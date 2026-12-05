#!/usr/bin/env node
// SDDU 结构回归（裸 node，零依赖）——断言 v6.3.0 能力层：12 个平级 skill / 可复制性 / 三分纪律
// 用法: node e2e/structure-regression.mjs
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, mkdtempSync, rmSync, readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join, dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, '..');
const template = join(repoRoot, 'sddu-project-template');
const skillsRoot = join(template, '.agents/skills');
const configRoot = join(template, '.sddu-config');
const installScript = join(repoRoot, 'scripts/install/install.sh');

const SKILLS = [
  'sddu', 'sddu-discovery', 'sddu-spec', 'sddu-plan', 'sddu-tasks', 'sddu-build',
  'sddu-review', 'sddu-validate', 'sddu-fast', 'sddu-roadmap', 'sddu-docs', 'sddu-config',
];
const STAGE_SKILLS = SKILLS.filter((s) => s !== 'sddu' && s !== 'sddu-config');
const EXPECTED_CONTRACTS = 32;
const EXPECTED_HOOKS = 20;
const SKILL_NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

let failures = 0;
function assert(cond, msg) {
  if (cond) { console.log(`  ✅ ${msg}`); }
  else { console.error(`  ❌ ${msg}`); failures++; }
}

// 递归字节哈希：目录 → Map(相对路径 → sha256)
function hashTree(dir, base = dir, acc = new Map()) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name);
    if (name.isDirectory()) hashTree(p, base, acc);
    else acc.set(relative(base, p), createHash('sha256').update(readFileSync(p)).digest('hex'));
  }
  return acc;
}

function readFrontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text);
  if (!m) return null;
  const block = m[1];
  const name = /^name:\s*(\S+)\s*$/m.exec(block)?.[1];
  const dm = /^description:\s*("([\s\S]*?)"|(.+?))\s*$/m.exec(block);
  return { name, description: dm ? (dm[2] ?? dm[3]) : undefined };
}

// 收集能力层全部文本文件
function capabilityFiles() {
  const out = [];
  (function walk(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith('.md')) out.push(p);
    }
  })(skillsRoot);
  return out;
}

function listSdduDirs(root) {
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true }).filter((e) => e.isDirectory() && e.name.startsWith('sddu')).map((e) => e.name).sort();
}

console.log('== SDDU 结构回归（v6.3.0 skill 化 + v6.4.0 roadmap 软联动）==');

// ─────────────────────────────────────────────────────────────
// ① 能力层结构：12 个平级 skill + front-matter 合规
// ─────────────────────────────────────────────────────────────
console.log('\n[1] 能力层结构（12 个平级 skill）');
assert(!existsSync(join(template, '.sddu')), '模板 .sddu/ 已退役');
assert(!existsSync(join(template, 'workspace/.sddu-config')), '.sddu-config 不寄居 workspace/');
assert(existsSync(join(template, 'workspace/ROADMAP.md')), '用户产物 workspace/ROADMAP.md 顶层平级');
const dirs = listSdduDirs(skillsRoot);
assert(dirs.length === 12, `模板包含 12 个 sddu* skill 目录（实际 ${dirs.length}）`);
assert(JSON.stringify(dirs) === JSON.stringify([...SKILLS].sort()), 'skill 目录清单与预期一致');

let frontmatterOk = 0;
for (const s of SKILLS) {
  const f = join(skillsRoot, s, 'SKILL.md');
  if (!existsSync(f)) { assert(false, `${s}/SKILL.md 存在`); continue; }
  const fm = readFrontmatter(readFileSync(f, 'utf8'));
  if (!fm) { assert(false, `${s}/SKILL.md 有 YAML front-matter`); continue; }
  const ok = fm.name === s && SKILL_NAME_RE.test(fm.name) && typeof fm.description === 'string' && fm.description.trim().length > 0;
  if (!ok) assert(false, `${s}/SKILL.md front-matter 合规（name==目录名 / 命名正则 / description 非空）`);
  else frontmatterOk++;
}
assert(frontmatterOk === 12, `12 个 SKILL.md front-matter 全合规（${frontmatterOk}/12）`);

assert(existsSync(join(skillsRoot, 'sddu/README.md')), '人读入门 README 随内核 skill 目录');
assert(existsSync(join(skillsRoot, 'sddu/LICENSE')), 'LICENSE 随内核 skill 目录');
assert(readFileSync(join(skillsRoot, 'sddu/SKILL.md'), 'utf8').includes('# SDDU — 方法论内核'), '内核 skill 正文即方法论内核');

let contracts = 0;
for (const s of SKILLS) {
  const cd = join(skillsRoot, s, 'contracts');
  if (existsSync(cd)) contracts += readdirSync(cd, { withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith('.md')).length;
}
assert(contracts === EXPECTED_CONTRACTS, `契约总数 = ${EXPECTED_CONTRACTS}（实际 ${contracts}）`);

// ─────────────────────────────────────────────────────────────
// ② 内核契约 + 路由表 + 零平台事实
// ─────────────────────────────────────────────────────────────
console.log('\n[2] 内核契约（唯一权威）');
const kernel = readFileSync(join(skillsRoot, 'sddu/SKILL.md'), 'utf8');
const phases = ['registered', 'discovered', 'specified', 'planned', 'tasked', 'builded', 'reviewed', 'validated'];
const statuses = ['tracked', 'completed', 'suspended', 'terminated', 'merged'];
assert(phases.every((p) => kernel.includes(p)), 'phase 8 值齐');
assert(statuses.every((s) => kernel.includes(s)), 'status 5 值齐');
let fieldsOk = 0;
for (const f of ['feature', 'featureId', 'name', 'version', 'phase', 'status', 'depth', 'childrens', 'phaseHistory', 'description', 'dependencies', 'suspendedUntil', 'mergedInto']) {
  if (kernel.includes(f)) fieldsOk++;
}
assert(fieldsOk === 13, `front-matter 字段契约 13 项齐（${fieldsOk}/13）`);
assert(kernel.includes('[SDDU-GATE-DENY]') && kernel.includes('[SDDU-GATE-ALLOW]'), '门禁拒绝/放行块协议在');
assert(kernel.includes('[SDDU-STATE-SYNC]'), '完成协议同步块在');
assert(kernel.includes('v6.5.0'), '内核版本 = v6.5.0');
// v6.5.0 状态文件模板（FR-STATE-002）
assert(existsSync(join(skillsRoot, 'sddu/contracts/state.md')), 'state.md 契约在内核 skill 内');
const stateTpl = readFileSync(join(skillsRoot, 'sddu/contracts/state.md'), 'utf8');
assert(['feature:', 'featureId:', 'name:', 'version:', 'phase:', 'status:', 'depth:', 'childrens:', 'phaseHistory:', 'dependencies:', 'suspendedUntil:', 'mergedInto:', 'description:'].every((f) => stateTpl.includes(f)), 'state 模板 front-matter 13 字段齐');
assert(['## 当前状态', '## 决策记录', '## 更新时间', '定稿标记'].every((s) => stateTpl.includes(s)), 'state 模板正文骨架四要素齐');
assert(stateTpl.includes('唯一格式权威') && stateTpl.includes('不开放用户覆盖'), 'state 模板权威头 + 覆盖例外声明');
assert(kernel.includes('格式唯一权威** = 本 skill 目录内 `contracts/state.md`'), '§10 声明格式唯一权威');
assert(kernel.includes('协议状态文件不开放用户覆盖'), '§10 覆盖例外显式声明');
// v6.4.0 软联动（FR-ROADMAP-002）
assert(/^\| 0 立项 \| registered \| Feature 目录 \+ state\.md \+ ROADMAP 登记行/m.test(kernel), '阶段 0 产物契约含 ROADMAP 登记行（软）');
assert(/^\| sddu-roadmap \| 版本规划与立项登记 \|/m.test(kernel), '路由表 roadmap 行 = 版本规划与立项登记');
assert(/\*\*回填触发\*\*（仅目标 phase = `validated`）/.test(kernel), '完成协议含 validated 后回填触发');
assert(kernel.includes('标记零即时写'), '标记命令零即时写（roadmap 行靠投影刷新）');
// v6.4.1 正文同步（FR-STATE-001）
assert(/3\. 同步 `state\.md` \*\*正文摘要\*\*/.test(kernel), '完成协议第 3 步 = 正文摘要同步');
assert(kernel.includes('由执行 Agent 按完成协议第 3 步与标记命令同步，用户零人工更新'), '§10 作者契约：Agent 同步、用户零人工更新');
assert(kernel.includes('标记后同步正文「当前状态」行'), '标记命令同步正文当前状态行');
let routeRows = 0;
for (const s of STAGE_SKILLS) if (new RegExp(`^\\| ${s} \\|`, 'm').test(kernel)) routeRows++;
assert(routeRows === STAGE_SKILLS.length, `路由表覆盖全部 10 个阶段/独立 skill（${routeRows}/${STAGE_SKILLS.length}）`);
assert(/^\| sddu-config \|/m.test(kernel), '路由表含 sddu-config');
assert(!/\.opencode|\.dsh|npm install|npx |tsc |\.agents\//.test(kernel), '内核零平台事实（不含宿主根名/命令）');

// ─────────────────────────────────────────────────────────────
// ②b v6.4.0 roadmap 软联动（FR-ROADMAP-002）
// ─────────────────────────────────────────────────────────────
console.log('\n[2b] roadmap 软联动（登记端口 / 回填端口 / 双时态）');
const roadmapSkill = readFileSync(join(skillsRoot, 'sddu-roadmap/SKILL.md'), 'utf8');
assert(roadmapSkill.includes('### 5.0 🔗 立项登记端口（register 时点）与回填端口（validated 触发）'), 'roadmap §5.0 登记端口 + 回填端口规程在');
assert(!roadmapSkill.includes('不适用（独立辅助 skill'), 'roadmap §2 不再是「不适用（独立辅助）」');
assert(roadmapSkill.includes('PR→FR 转化'), 'PR→FR 转化协议在');
assert(roadmapSkill.includes('唯一例外 = PR→FR 转化两卡结构'), 'entry 键稳定性 PR→FR 两卡例外在');
assert(roadmapSkill.includes('零即时写'), '标记零即时写在 roadmap 规程');
assert(roadmapSkill.includes('不自动创建'), '软联动：ROADMAP 缺失不自动创建');
assert(!roadmapSkill.includes('[SDDU-GATE-DENY]'), '软联动：roadmap skill 无门禁拒绝块（全部提示级）');
const h2Roadmap = (roadmapSkill.match(/^## /gm) || []).length;
assert(h2Roadmap === 10, `roadmap skill H2 = 10（§1–§9 + 修订记录，实际 ${h2Roadmap}）`);

// ─────────────────────────────────────────────────────────────
// ③ 相对引用（可复制性）+ 无 .sddu/ 残留
// ─────────────────────────────────────────────────────────────
console.log('\n[3] 相对引用（可复制性）');
let sdduRefs = 0, absRefs = 0, siblingRefs = 0, siblingMissing = 0, selfContractRefs = 0, selfContractMissing = 0;
for (const f of capabilityFiles()) {
  const text = readFileSync(f, 'utf8');
  const dir = dirname(f);
  const rel = relative(skillsRoot, f);
  // .sddu/ 残留（排除合法的 .sddu-config）
  const bare = text.replace(/\.sddu-config/g, '');
  if (/\.sddu\//.test(bare) || /(^|[^.\w])\.sddu([/\s]|$)/.test(bare)) { sdduRefs++; console.error(`     ↳ .sddu 残留: ${rel}`); }
  // 绝对路径
  if (/(^|\s)\/(Users|home|workspaces)\//.test(text) || /[A-Za-z]:\\\\/.test(text)) { absRefs++; console.error(`     ↳ 绝对路径: ${rel}`); }
  // 兄弟 skill 引用可解析（阶段 skill → ../sddu/SKILL.md；内核 → 路由表 ../<skill>/SKILL.md）
  for (const m of text.matchAll(/((?:\.\.\/)+)(sddu(?:-[a-z]+)?)\/SKILL\.md/g)) {
    siblingRefs++;
    if (!existsSync(resolve(dir, m[1], m[2], 'SKILL.md'))) { siblingMissing++; console.error(`     ↳ 兄弟引用不可解析: ${rel} → ${m[1]}${m[2]}/SKILL.md`); }
  }
  for (const m of text.matchAll(/^\| (sddu(?:-[a-z]+)?) \|/gm)) {
    siblingRefs++;
    if (!existsSync(resolve(dir, '..', m[1], 'SKILL.md'))) { siblingMissing++; console.error(`     ↳ 路由表目标不可解析: ${rel} → ../${m[1]}/SKILL.md`); }
  }
  // 自身契约引用（相对本 skill）
  for (const m of text.matchAll(/`contracts\/([A-Za-z0-9_.\-]+\.md)`/g)) {
    selfContractRefs++;
    if (!existsSync(join(dir, 'contracts', m[1])) && !existsSync(join(dir, '..', 'contracts', m[1]))) { selfContractMissing++; console.error(`     ↳ 契约引用不可解析: ${rel} → contracts/${m[1]}`); }
  }
}
assert(sdduRefs === 0, `能力层零 .sddu/ 残留（${sdduRefs} 处）`);
assert(absRefs === 0, `能力层零绝对路径（${absRefs} 处）`);
assert(siblingRefs > 0 && siblingMissing === 0, `兄弟 skill 相对引用全部可解析（${siblingRefs} 处）`);
assert(selfContractRefs > 0 && selfContractMissing === 0, `contracts/ 相对引用全部可解析（${selfContractRefs} 处）`);
for (const s of STAGE_SKILLS) {
  const t = readFileSync(join(skillsRoot, s, 'SKILL.md'), 'utf8');
  assert(t.includes('权威来源：内核 skill（../sddu/SKILL.md）'), `${s} 权威来源头指向兄弟内核 skill`);
}

// ─────────────────────────────────────────────────────────────
// ④ 钩子：镜像布局 + 仅注释 + 五要素
// ─────────────────────────────────────────────────────────────
console.log('\n[4] 配置钩子（镜像布局 / 仅注释）');
const hookDirs = readdirSync(configRoot, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
assert(hookDirs.length === 10, `配置镜像目录 = 10（实际 ${hookDirs.length}）`);
assert(hookDirs.every((d) => listSdduDirs(skillsRoot).includes(d)), '配置目录名与 skill 名一一镜像');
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
  assert(existsSync(join(proj, '.agents/skills/sddu/SKILL.md')), '安装后内核 skill 落位');
  assert(listSdduDirs(join(proj, '.agents/skills')).length === 12, '安装后 12 个 skill 落位');
  assert(existsSync(join(proj, 'workspace/ROADMAP.md')), '安装后 workspace 种子落位');
  assert(existsSync(join(proj, '.sddu-config/sddu-build/before.md')), '安装后 .sddu-config 镜像落位');
  assert(!existsSync(join(proj, '.sddu')), '安装后无 .sddu/（能力层纯 skill）');

  // 用户区指纹 + 宿主其他 skill
  writeFileSync(join(proj, 'workspace/fingerprint.txt'), 'user-artifact-marker');
  writeFileSync(join(proj, '.sddu-config/sddu-build/before.md'), '# user edited\nmy rule\n');
  mkdirSync(join(proj, '.agents/skills/my-skill'), { recursive: true });
  writeFileSync(join(proj, '.agents/skills/my-skill/SKILL.md'), '---\nname: my-skill\ndescription: host skill\n---\n');
  const wsBefore = hashTree(join(proj, 'workspace'));
  const cfgBefore = hashTree(join(proj, '.sddu-config'));
  execSync(`bash "${installScript}" "${proj}"`, { stdio: 'pipe' });
  assert([...wsBefore].every(([k, v]) => hashTree(join(proj, 'workspace')).get(k) === v) && hashTree(join(proj, 'workspace')).size === wsBefore.size, 'workspace 重装逐字节不变');
  assert([...cfgBefore].every(([k, v]) => hashTree(join(proj, '.sddu-config')).get(k) === v) && hashTree(join(proj, '.sddu-config')).size === cfgBefore.size, '.sddu-config 重装逐字节不变');
  assert(hashTree(join(proj, '.agents/skills/sddu')).get('SKILL.md') === hashTree(join(skillsRoot, 'sddu')).get('SKILL.md'), '能力层重装可重建（内核与模板一致）');
  assert(existsSync(join(proj, '.agents/skills/my-skill/SKILL.md')), '宿主其他 skill 零触碰');

  // ── ⑥ 旧布局迁移（v6.2 → v6.3）──
  console.log('\n[6] 旧布局迁移（v6.2 → v6.3）');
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
  assert(!existsSync(join(old, '.sddu')), '迁移：旧 .sddu/ 已废弃');
  assert(readFileSync(join(old, 'workspace/ROADMAP.md'), 'utf8') === 'OLD-ROADMAP', '迁移：产物 ROADMAP 无损');
  assert(readFileSync(join(old, 'workspace/specs-tree-root/my-feature/state.md'), 'utf8') === 'OLD-STATE', '迁移：specs-tree 无损');
  assert(existsSync(join(old, '.agents/skills/sddu/SKILL.md')) && readFileSync(join(old, '.agents/skills/sddu/SKILL.md'), 'utf8').includes('v6.5.0'), '迁移：能力层重建为 v6.5.0');
  assert(existsSync(join(old, '.agents/skills/sddu/contracts/state.md')), '迁移：state.md 契约随安装落位');
  const backups = readdirSync(old).filter((n) => n.startsWith('.sddu-migration-backup-'));
  assert(backups.length === 1, '迁移：旧本体留有备份目录');

  // ── ⑦ 冲突防护 ──
  console.log('\n[7] workspace 冲突防护');
  const conflict = join(tmp, 'conflictproj');
  mkdirSync(join(conflict, 'workspace'), { recursive: true });
  writeFileSync(join(conflict, 'workspace/pnpm-workspace.yaml'), 'packages: []');
  let refused = false;
  try { execSync(`bash "${installScript}" "${conflict}"`, { stdio: 'pipe' }); } catch { refused = true; }
  assert(refused, '非 SDDU workspace → 安装拒绝');
  assert(readFileSync(join(conflict, 'workspace/pnpm-workspace.yaml'), 'utf8') === 'packages: []', '冲突目录内容未被改动');

  // ── ⑧ 复制演练（整套 SDDU 复制到用户级 skills 根）──
  console.log('\n[8] 复制演练（用户级安装）');
  const userRoot = join(tmp, 'user-skills');
  mkdirSync(userRoot, { recursive: true });
  for (const s of SKILLS) cpSync(join(skillsRoot, s), join(userRoot, s), { recursive: true });
  assert(listSdduDirs(userRoot).length === 12, '复制后 12 个 skill 齐全');
  const copiedKernel = readFileSync(join(userRoot, 'sddu/SKILL.md'), 'utf8');
  assert(!/\.sddu\//.test(copiedKernel.replace(/\.sddu-config/g, '')), '复制后内核零 .sddu/ 引用');
  let resolved = 0, routed = 0;
  for (const m of copiedKernel.matchAll(/^\| (sddu(?:-[a-z]+)?) \|/gm)) {
    routed++;
    if (existsSync(join(userRoot, m[1], 'SKILL.md'))) resolved++;
    else console.error(`     ↳ 复制后路由目标不可解析: ${m[1]}`);
  }
  assert(routed >= STAGE_SKILLS.length && resolved >= routed, `复制后内核路由表全部可解析（${resolved}/${routed}）`);
  assert(readFileSync(join(userRoot, 'sddu-config/SKILL.md'), 'utf8').includes('项目根'), 'sddu-config 随复制可用（含项目根解析）');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(failures === 0 ? '\n== 结构回归通过 ==' : `\n== 结构回归失败 ${failures} 项 ==`);
process.exit(failures === 0 ? 0 : 1);
