#!/usr/bin/env node
// SDDU 结构回归（裸 node，零依赖）——断言 v6.6.0 能力层：单 skill 归一（.sddu/ 本体 + 薄启动器）/ 可复制性 / 三分纪律
// 用法: node e2e/structure-regression.mjs
// 约定：任一断言失败即退出非零；输出含失败明细（↳ 行）。

import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync, mkdtempSync, rmSync, cpSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { execSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, '..');
const template = join(repoRoot, 'sddu-project-template');
const skillsRoot = join(template, '.agents/skills');      // 薄启动器层（harness 只扫这一层）
const capabilityRoot = join(template, '.sddu');            // 能力本体
const unitsRoot = join(capabilityRoot, 'skills');          // 内部 skill 单元层
const configRoot = join(template, '.sddu-config');
const workspaceRoot = join(template, '.sddu-workspace');
const installScript = join(repoRoot, 'scripts/install/install.sh');

const UNITS = [
  'sddu-discovery', 'sddu-spec', 'sddu-plan', 'sddu-tasks', 'sddu-build',
  'sddu-review', 'sddu-validate', 'sddu-fast', 'sddu-roadmap', 'sddu-docs', 'sddu-config',
];
const EXPECTED_CONTRACTS = 32;
const EXPECTED_HOOKS = 20;
const SKILL_NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

let failures = 0;
function assert(cond, label) {
  if (cond) { console.log(`  ✅ ${label}`); } else { failures++; console.error(`  ❌ ${label}`); }
}

function listSdduDirs(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name);
    if (name.isDirectory() && /^sddu/.test(name.name)) out.push(name.name);
  }
  return out.sort();
}

function readFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text);
  if (!m) return {};
  const block = m[1];
  const name = /^name:\s*(\S+)\s*$/m.exec(block)?.[1];
  const dm = /^description:\s*("([\s\S]*?)"|(.+?))\s*$/m.exec(block);
  return { name, description: dm?.[2] ?? dm?.[3] };
}

function* walkMd(dir) {
  if (!existsSync(dir)) return;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walkMd(p);
    else if (e.isFile() && e.name.endsWith('.md')) yield p;
  }
}
function* capabilityFiles() { yield* walkMd(capabilityRoot); yield* walkMd(join(skillsRoot, 'sddu')); }

function hashTree(root) {
  const map = new Map();
  for (const f of walkMd(root)) map.set(relative(root, f), readFileSync(f, 'utf8'));
  return map;
}

// ─────────────────────────────────────────────────────────────
console.log('== SDDU 结构回归（v6.6.0 单 skill 归一）==');

// ─────────────────────────────────────────────────────────────
// ① 能力层结构：薄启动器 + .sddu/ 本体 + 11 内部单元
// ─────────────────────────────────────────────────────────────
console.log('\n[1] 能力层结构（.sddu/ 本体 + 薄启动器）');
assert(!existsSync(join(template, 'workspace')), '旧 workspace/ 顶层已退役');
assert(!existsSync(join(workspaceRoot, '.sddu-config')), '.sddu-config 不寄居 .sddu-workspace/');
assert(existsSync(join(workspaceRoot, 'ROADMAP.md')), '用户产物 .sddu-workspace/ROADMAP.md 顶层平级');

const launcher = readFileSync(join(skillsRoot, 'sddu/SKILL.md'), 'utf8');
const launcherLines = launcher.split('\n').length;
assert(launcherLines <= 30, `薄启动器 ≤30 行（实际 ${launcherLines}）`);
const launcherFm = readFrontmatter(launcher);
assert(launcherFm.name === 'sddu' && typeof launcherFm.description === 'string' && launcherFm.description.length > 0, '薄启动器 front-matter 合规');
assert(launcher.includes('../../../.sddu/SKILL.md'), '薄启动器含本体指针');
for (const k of ['discovery', 'spec', 'plan', 'tasks', 'build', 'review', 'validate', 'fast', 'roadmap', 'docs', 'config']) {
  assert(new RegExp(`\\b${k}\\b`).test(launcher), `薄启动器兜底路由表含 ${k} 关键词`);
}
assert(listSdduDirs(skillsRoot).join() === 'sddu', '模板 .agents/skills/ 仅 sddu 一个 skill（宿主唯一可见入口）');

const unitDirs = listSdduDirs(unitsRoot);
assert(unitDirs.length === 11, `.sddu/skills/ 11 个内部单元（实际 ${unitDirs.length}）`);
assert(JSON.stringify(unitDirs) === JSON.stringify([...UNITS].sort()), '内部单元清单与预期一致');

let frontmatterOk = 0;
for (const s of UNITS) {
  const f = join(unitsRoot, s, 'SKILL.md');
  assert(existsSync(f), `${s}/SKILL.md 在位`);
  const fm = readFrontmatter(readFileSync(f, 'utf8'));
  const ok = fm.name === s && SKILL_NAME_RE.test(fm.name) && typeof fm.description === 'string' && fm.description.trim().length > 0;
  if (ok) frontmatterOk++;
}
assert(frontmatterOk === 11, `11 个内部单元 SKILL.md front-matter 全合规（${frontmatterOk}/11）`);

assert(existsSync(join(capabilityRoot, 'README.md')), '人读入门 README 随内核本体');
assert(existsSync(join(capabilityRoot, 'LICENSE')), 'LICENSE 随内核本体');
assert(readFileSync(join(capabilityRoot, 'SKILL.md'), 'utf8').includes('# SDDU — 方法论内核'), '内核正文即方法论内核');

let contracts = 0;
for (const f of capabilityFiles()) if (dirname(f).endsWith('contracts')) contracts++;
assert(contracts === EXPECTED_CONTRACTS, `契约总数 = ${EXPECTED_CONTRACTS}（实际 ${contracts}）`);

// ─────────────────────────────────────────────────────────────
// ② 内核契约 + 路由表 + 零平台事实
// ─────────────────────────────────────────────────────────────
console.log('\n[2] 内核契约（唯一权威）');
const kernel = readFileSync(join(capabilityRoot, 'SKILL.md'), 'utf8');
const phases = ['registered', 'discovered', 'specified', 'planned', 'tasked', 'builded', 'reviewed', 'validated'];
const statuses = ['tracked', 'completed', 'suspended', 'terminated', 'merged'];
assert(phases.every((p) => kernel.includes(p)), 'phase 8 值齐');
assert(statuses.every((s) => kernel.includes(s)), 'status 5 值齐');
let fieldsOk = 0;
for (const f of ['feature', 'featureId', 'name', 'version', 'phase', 'status', 'depth', 'childrens', 'phaseHistory', 'dependencies', 'suspendedUntil', 'mergedInto', 'description']) {
  if (kernel.includes(f + ':')) fieldsOk++;
}
assert(fieldsOk === 13, `front-matter 字段契约 13 项齐（${fieldsOk}/13）`);
assert(kernel.includes('[SDDU-GATE-DENY]') && kernel.includes('[SDDU-GATE-ALLOW]'), '门禁拒绝/放行块协议在');
assert(kernel.includes('[SDDU-STATE-SYNC]'), '完成协议同步块在');
assert(kernel.includes('v6.6.0'), '内核版本 = v6.6.0');

assert(existsSync(join(capabilityRoot, 'contracts/state.md')), 'state.md 契约在内核本体内');
const stateTpl = readFileSync(join(capabilityRoot, 'contracts/state.md'), 'utf8');
assert(['feature:', 'featureId:', 'name:', 'version:', 'phase:', 'status:', 'depth:', 'childrens:', 'phaseHistory:', 'dependencies:', 'suspendedUntil:', 'mergedInto:', 'description:'].every((f) => stateTpl.includes(f)), 'state 模板 front-matter 13 字段齐');
assert(['## 当前状态', '## 决策记录', '## 更新时间', '定稿标记'].every((s) => stateTpl.includes(s)), 'state 模板正文骨架四要素齐');
assert(stateTpl.includes('唯一格式权威') && stateTpl.includes('不开放用户覆盖'), 'state 模板权威头 + 覆盖例外声明');
assert(kernel.includes('格式唯一权威** = 本 skill 目录内 `contracts/state.md`'), '§10 声明格式唯一权威');
assert(kernel.includes('协议状态文件不开放用户覆盖'), '§10 覆盖例外显式声明');

assert(/^\| 0 立项 \| registered \| Feature 目录 \+ state\.md \+ ROADMAP 登记行/m.test(kernel), '阶段 0 产物契约含 ROADMAP 登记行（软）');
assert(/^\| sddu-roadmap \| 版本规划与立项登记 \|/m.test(kernel), '路由表 roadmap 行 = 版本规划与立项登记');
assert(/\*\*回填触发\*\*（仅目标 phase = `validated`）/.test(kernel), '完成协议含 validated 后回填触发');
assert(kernel.includes('标记零即时写'), '标记命令零即时写（roadmap 行靠投影刷新）');

assert(/3\. 同步 `state\.md` \*\*正文摘要\*\*/.test(kernel), '完成协议第 3 步 = 正文摘要同步');
assert(kernel.includes('由执行 Agent 按本协议维护，用户零人工更新'), '§10 作者契约：Agent 同步、用户零人工更新');
assert(kernel.includes('标记后同步正文「当前状态」行'), '标记命令同步正文当前状态行');
let routeRows = 0;
for (const m of kernel.matchAll(/^\| (sddu-[a-z]+) \|/gm)) routeRows++;
assert(routeRows === UNITS.length, `路由表覆盖全部 11 个内部单元（${routeRows}/${UNITS.length}）`);
assert(!/\.opencode|npm install|npx |tsc /.test(kernel), '内核零平台命令事实');

// ─────────────────────────────────────────────────────────────
// ②b v6.4.0 roadmap 软联动（FR-ROADMAP-002）
// ─────────────────────────────────────────────────────────────
console.log('\n[2b] roadmap 软联动（登记端口 / 回填端口 / 双时态）');
const roadmapSkill = readFileSync(join(unitsRoot, 'sddu-roadmap/SKILL.md'), 'utf8');
assert(roadmapSkill.includes('### 5.0 🔗 立项登记端口（register 时点）与回填端口（validated 触发）'), 'roadmap §5.0 登记端口 + 回填端口规程在');
assert(!roadmapSkill.includes('不适用（独立辅助 skill'), 'roadmap §2 不再是「不适用（独立辅助）」');
assert(roadmapSkill.includes('PR→FR 转化'), 'PR→FR 转化协议在');
assert(roadmapSkill.includes('唯一例外 = PR→FR 转化两卡结构'), 'entry 键稳定性 PR→FR 两卡例外在');
assert(roadmapSkill.includes('零即时写'), '标记零即时写在 roadmap 规程');
assert(roadmapSkill.includes('不自动创建'), '软联动：ROADMAP 缺失不自动创建');
assert(!roadmapSkill.includes('[SDDU-GATE-DENY]'), '软联动：roadmap 单元无门禁拒绝块（全部提示级）');
const h2Roadmap = (roadmapSkill.match(/^## /gm) || []).length;
assert(h2Roadmap === 10, `roadmap 单元 H2 = 10（§1–§9 + 修订记录，实际 ${h2Roadmap}）`);

// ─────────────────────────────────────────────────────────────
// ②c v6.6.0 单 skill 归一（FR-SKILL-003）路径改写清零 + dogfood
// ─────────────────────────────────────────────────────────────
console.log('\n[2c] 单 skill 归一（路径白名单 / 仓库↔模板一致）');
assert(!/`\.\.\/sddu/.test(kernel), '内核零 ../sddu 旧引用');
assert(kernel.includes('.sddu-workspace/'), '内核产物路径 = .sddu-workspace/');
assert(kernel.includes('钩子目录对齐'), '§9 规则 9：钩子目录与内部单元名对齐约定（FR-007）');
const repoCap = hashTree(join(repoRoot, '.sddu'));
const tplCap = hashTree(capabilityRoot);
assert(repoCap.size === tplCap.size && [...repoCap].every(([k, v]) => tplCap.get(k) === v), '仓库 .sddu/ ↔ 模板 .sddu/ 逐字节一致（dogfood）');
const repoLauncher = readFileSync(join(repoRoot, '.agents/skills/sddu/SKILL.md'), 'utf8');
assert(repoLauncher === launcher, '仓库 ↔ 模板薄启动器逐字节一致（dogfood）');

// ─────────────────────────────────────────────────────────────
// ③ 相对引用（可复制性）+ 旧路径残留清零
// ─────────────────────────────────────────────────────────────
console.log('\n[3] 相对引用（可复制性）');
let absRefs = 0, unitRefs = 0, unitMissing = 0, selfContractRefs = 0, selfContractMissing = 0, oldKernelRefs = 0, oldWorkspaceRefs = 0;
for (const f of capabilityFiles()) {
  const text = readFileSync(f, 'utf8');
  const dir = dirname(f);
  const rel = relative(capabilityRoot, f);
  // 绝对路径
  if (/(^|\s)\/(Users|home|workspaces)\//.test(text) || /[A-Za-z]:\\\\/.test(text)) { absRefs++; console.error(`     ↳ 绝对路径: ${rel}`); }
  // 旧内核引用残留（单元 → ../sddu/SKILL.md 应改为 ../../SKILL.md）
  if (/`\.\.\/sddu\/SKILL\.md`/.test(text)) { oldKernelRefs++; console.error(`     ↳ 旧内核引用: ${rel}`); }
  // 功能性 workspace/ 残留（排除 .sddu-workspace）
  const bareWs = text.split('\n').filter((l) => !/^\| v[0-9]/.test(l.trim())).join('\n').replace(/\.sddu-workspace/g, '').replace(/workspace-migration-backup/g, '');
  if (/`workspace\/|（workspace\/| workspace\//.test(bareWs)) { oldWorkspaceRefs++; console.error(`     ↳ 旧产物路径: ${rel}`); }
  // 内部单元引用可解析（单元 → ../sddu-<x>/SKILL.md）
  for (const m of text.matchAll(/((?:\.\.\/)+)(sddu(?:-[a-z]+)?)\/SKILL\.md/g)) {
    if (f === join(capabilityRoot, 'SKILL.md')) continue; // 内核不再用 ../ 相对引用路由
    unitRefs++;
    if (!existsSync(resolve(dir, m[1], m[2], 'SKILL.md'))) { unitMissing++; console.error(`     ↳ 单元引用不可解析: ${rel} → ${m[1]}${m[2]}/SKILL.md`); }
  }
  // 自身契约引用（相对本单元）
  for (const m of text.matchAll(/`contracts\/([A-Za-z0-9_.\-]+\.md)`/g)) {
    selfContractRefs++;
    if (!existsSync(join(dir, 'contracts', m[1])) && !existsSync(join(dir, '..', 'contracts', m[1]))) { selfContractMissing++; console.error(`     ↳ 契约引用不可解析: ${rel} → contracts/${m[1]}`); }
  }
}
assert(absRefs === 0, `能力层零绝对路径（${absRefs} 处）`);
assert(oldKernelRefs === 0, `能力层零旧内核 ../sddu/SKILL.md 引用（${oldKernelRefs} 处）`);
assert(oldWorkspaceRefs === 0, `能力层零功能性 workspace/ 旧路径（${oldWorkspaceRefs} 处）`);
assert(unitMissing === 0, `内部单元相对引用全部可解析（${unitRefs} 处，0 属正常——权威来源头由下方断言覆盖）`);
assert(selfContractRefs > 0 && selfContractMissing === 0, `contracts/ 相对引用全部可解析（${selfContractRefs} 处）`);
for (const s of UNITS) {
  const t = readFileSync(join(unitsRoot, s, 'SKILL.md'), 'utf8');
  assert(t.includes('权威来源：内核 skill（../../SKILL.md）'), `${s} 权威来源头指向内核（../../SKILL.md）`);
}

// ─────────────────────────────────────────────────────────────
// ④ 钩子：镜像布局 + 仅注释 + 五要素 + 与内部单元对齐（FR-007）
// ─────────────────────────────────────────────────────────────
console.log('\n[4] 配置钩子（镜像布局 / 仅注释 / 对齐）');
const hookDirs = readdirSync(configRoot, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
assert(hookDirs.length === 10, `配置镜像目录 = 10（实际 ${hookDirs.length}）`);
assert(hookDirs.every((d) => unitDirs.includes(d)), '配置目录名与内部单元名一一对齐（FR-007）');
let hooks = 0, commentOnly = 0, withHeader = 0;
for (const d of hookDirs) {
  for (const side of ['before', 'after']) {
    const p = join(configRoot, d, `${side}.md`);
    if (!existsSync(p)) continue;
    hooks++;
    const text = readFileSync(p, 'utf8');
    const effective = text.split('\n').filter((l) => !l.trim().startsWith('#')).join('').trim();
    if (effective === '') commentOnly++;
    if (text.includes('时机') && text.includes('留空') && text.includes('参考')) withHeader++;
  }
}
assert(hooks === EXPECTED_HOOKS, `钩子文件 = ${EXPECTED_HOOKS}（实际 ${hooks}）`);
assert(commentOnly === EXPECTED_HOOKS, `钩子文件仅注释无生效内容（${commentOnly}/${EXPECTED_HOOKS}）`);
assert(withHeader === EXPECTED_HOOKS, `钩子注释头五要素齐（${withHeader}/${EXPECTED_HOOKS}）`);
assert(!existsSync(join(configRoot, 'modules')), '旧 .sddu-config/modules/ 布局归零');
assert(!/\.sddu\/modules/.test(readFileSync(join(configRoot, 'sddu-build/before.md'), 'utf8')), '钩子注释头无旧本体路径');

// ─────────────────────────────────────────────────────────────
// ⑤ 安装范式（三分纪律 + 逐字节不变 + 宿主其他 skill 不动）
// ─────────────────────────────────────────────────────────────
console.log('\n[5] 安装范式（三分纪律）');
const tmp = mkdtempSync(join(tmpdir(), 'sddu-e2e-'));
try {
  const proj = join(tmp, 'proj');
  execSync(`bash "${installScript}" "${proj}"`, { stdio: 'pipe' });
  assert(existsSync(join(proj, '.sddu/SKILL.md')), '安装后内核本体落位 .sddu/');
  assert(listSdduDirs(join(proj, '.sddu/skills')).length === 11, '安装后 11 个内部单元落位');
  assert(existsSync(join(proj, '.agents/skills/sddu/SKILL.md')), '安装后薄启动器落位');
  assert(listSdduDirs(join(proj, '.agents/skills')).join() === 'sddu', '安装后 .agents/skills/ 仅 sddu 一项');
  assert(existsSync(join(proj, '.sddu-workspace/ROADMAP.md')), '安装后 .sddu-workspace 种子落位');
  assert(existsSync(join(proj, '.sddu-config/sddu-build/before.md')), '安装后 .sddu-config 镜像落位');

  // 用户区指纹 + 宿主其他 skill
  writeFileSync(join(proj, '.sddu-workspace/fingerprint.txt'), 'user-artifact-marker');
  writeFileSync(join(proj, '.sddu-config/sddu-build/before.md'), '# user edited\nmy rule\n');
  mkdirSync(join(proj, '.agents/skills/my-skill'), { recursive: true });
  writeFileSync(join(proj, '.agents/skills/my-skill/SKILL.md'), '---\nname: my-skill\ndescription: host skill\n---\n');
  const wsBefore = hashTree(join(proj, '.sddu-workspace'));
  const cfgBefore = hashTree(join(proj, '.sddu-config'));
  execSync(`bash "${installScript}" "${proj}"`, { stdio: 'pipe' });
  assert([...wsBefore].every(([k, v]) => hashTree(join(proj, '.sddu-workspace')).get(k) === v) && hashTree(join(proj, '.sddu-workspace')).size === wsBefore.size, '.sddu-workspace 重装逐字节不变');
  assert([...cfgBefore].every(([k, v]) => hashTree(join(proj, '.sddu-config')).get(k) === v) && hashTree(join(proj, '.sddu-config')).size === cfgBefore.size, '.sddu-config 重装逐字节不变');
  assert([...repoCap].every(([k, v]) => hashTree(join(proj, '.sddu')).get(k) === v), '能力层重装可重建（本体与模板逐字节一致）');
  assert(readFileSync(join(proj, '.agents/skills/sddu/SKILL.md'), 'utf8') === launcher, '薄启动器重装与模板一致');
  assert(existsSync(join(proj, '.agents/skills/my-skill/SKILL.md')), '宿主其他 skill 零触碰');

  // ── ⑥ 旧布局迁移（v6.1/v6.2 单文件 + 产物区改名，ADR-039）──
  console.log('\n[6] 旧布局迁移（ADR-039）');
  const old = join(tmp, 'oldproj');
  mkdirSync(join(old, '.sddu/modules/sddu-build'), { recursive: true });
  mkdirSync(join(old, '.sddu/workspace'), { recursive: true });
  writeFileSync(join(old, '.sddu/sddu.md'), 'OLD-V62-KERNEL');
  writeFileSync(join(old, '.sddu/modules/sddu-build/sddu-build.md'), 'OLD-MODULE');
  mkdirSync(join(old, '.sddu-config/modules/sddu-build'), { recursive: true });
  writeFileSync(join(old, '.sddu-config/modules/sddu-build/sddu-build-before.md'), '# user hook\nMY-RULE\n');
  writeFileSync(join(old, '.sddu-config/modules/sddu-build/sddu-build-after.md'), '# user hook\nMY-AFTER\n');
  mkdirSync(join(old, 'workspace/specs-tree-root/my-feature'), { recursive: true });
  writeFileSync(join(old, 'workspace/ROADMAP.md'), 'OLD-ROADMAP');
  writeFileSync(join(old, 'workspace/specs-tree-root/my-feature/state.md'), 'OLD-STATE');
  execSync(`bash "${installScript}" "${old}"`, { stdio: 'pipe' });
  assert(readFileSync(join(old, '.sddu-config/sddu-build/before.md'), 'utf8').includes('MY-RULE'), '迁移：before 钩子内容无损保留');
  assert(readFileSync(join(old, '.sddu-config/sddu-build/after.md'), 'utf8').includes('MY-AFTER'), '迁移：after 钩子内容无损保留');
  assert(existsSync(join(old, '.sddu/skills')), '迁移：.sddu/ 重建为新本体（skills/ 结构）');
  assert(readFileSync(join(old, '.sddu-workspace/ROADMAP.md'), 'utf8') === 'OLD-ROADMAP', '迁移：产物 ROADMAP 无损迁入 .sddu-workspace/');
  assert(readFileSync(join(old, '.sddu-workspace/specs-tree-root/my-feature/state.md'), 'utf8') === 'OLD-STATE', '迁移：specs-tree 无损迁入');
  assert(existsSync(join(old, '.agents/skills/sddu/SKILL.md')) && readFileSync(join(old, '.agents/skills/sddu/SKILL.md'), 'utf8') === launcher, '迁移：薄启动器重建');
  assert(readFileSync(join(old, '.sddu/SKILL.md'), 'utf8').includes('v6.6.0'), '迁移：内核本体 v6.6.0');
  assert(existsSync(join(old, '.sddu/contracts/state.md')), '迁移：state.md 契约随安装落位');
  assert(readdirSync(old).filter((n) => n.startsWith('.sddu-migration-backup-')).length === 1, '迁移：旧本体留有备份目录');
  assert(readdirSync(old).some((n) => n.startsWith('workspace-migration-backup-')), '迁移：旧产物区留有备份目录');

  // ── ⑦ 冲突防护 ──
  console.log('\n[7] .sddu-workspace 冲突防护 + 宿主自有 .sddu/ 拒绝');
  const conflict = join(tmp, 'conflictproj');
  mkdirSync(join(conflict, '.sddu-workspace'), { recursive: true });
  writeFileSync(join(conflict, '.sddu-workspace/pnpm-workspace.yaml'), 'packages: []');
  let refused = false;
  try { execSync(`bash "${installScript}" "${conflict}"`, { stdio: 'pipe' }); } catch { refused = true; }
  assert(refused, '非 SDDU .sddu-workspace → 安装拒绝');
  assert(readFileSync(join(conflict, '.sddu-workspace/pnpm-workspace.yaml'), 'utf8') === 'packages: []', '冲突目录内容未被改动');
  const foreign = join(tmp, 'foreignproj');
  mkdirSync(join(foreign, '.sddu'), { recursive: true });
  writeFileSync(join(foreign, '.sddu/my-data.txt'), 'host owned');
  let refused2 = false;
  try { execSync(`bash "${installScript}" "${foreign}"`, { stdio: 'pipe' }); } catch { refused2 = true; }
  assert(refused2, '宿主自有 .sddu/（无 sddu.md 单文件且无 skills/）→ 安装拒绝（EC-003）');
  assert(readFileSync(join(foreign, '.sddu/my-data.txt'), 'utf8') === 'host owned', '宿主自有目录内容未被改动');

  // ── ⑧ 复制演练（.sddu/ + 薄启动器整组复制到用户级）──
  console.log('\n[8] 复制演练（用户级安装）');
  const userRoot = join(tmp, 'user-home');
  mkdirSync(join(userRoot, '.agents/skills'), { recursive: true });
  cpSync(capabilityRoot, join(userRoot, '.sddu'), { recursive: true });
  cpSync(join(skillsRoot, 'sddu'), join(userRoot, '.agents/skills/sddu'), { recursive: true });
  assert(listSdduDirs(join(userRoot, '.sddu/skills')).length === 11, '复制后 11 个内部单元齐全');
  const copiedKernel = readFileSync(join(userRoot, '.sddu/SKILL.md'), 'utf8');
  let resolved = 0, routed = 0;
  for (const m of copiedKernel.matchAll(/^\| (sddu-[a-z]+) \|/gm)) {
    routed++;
    if (existsSync(join(userRoot, '.sddu/skills', m[1], 'SKILL.md'))) resolved++;
    else console.error(`     ↳ 复制后路由目标不可解析: ${m[1]}`);
  }
  assert(routed === UNITS.length && resolved === routed, `复制后内核路由表全部可解析（${resolved}/${routed}）`);
  assert(readFileSync(join(userRoot, '.agents/skills/sddu/SKILL.md'), 'utf8') === launcher, '复制后薄启动器可用（指针与本体同根）');
  assert(readFileSync(join(userRoot, '.sddu/skills/sddu-config/SKILL.md'), 'utf8').includes('项目根'), 'sddu-config 随复制可用（含项目根解析）');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(failures === 0 ? '\n== 结构回归通过 ==' : `\n== 结构回归失败 ${failures} 项 ==`);
process.exit(failures === 0 ? 0 : 1);
