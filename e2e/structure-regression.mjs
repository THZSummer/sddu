#!/usr/bin/env node
// SDDU 结构回归（裸 node，零依赖）——断言安装范式三分纪律与内核契约（v6.1.0）
// 用法: node e2e/structure-regression.mjs
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, mkdtempSync, rmSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, '..');
const template = join(repoRoot, 'sddu-project-template');
const installScript = join(repoRoot, 'scripts/install/install.sh');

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

console.log('== SDDU 结构回归 ==');

// ① 模板树基线断言（v6.1.0 平级三分）
console.log('\n[1] 模板树结构（三分平级）');
assert(existsSync(join(template, '.agents/skills/sddu/SKILL.md')), '唯一入口索引存在');
assert(existsSync(join(template, '.sddu/sddu.md')), '内核 sddu.md 存在（.sddu/sddu.md 单段）');
assert(existsSync(join(template, '.sddu/README.md')), 'README 入本体');
assert(existsSync(join(template, '.sddu/LICENSE')), 'LICENSE 入本体');
assert(existsSync(join(template, '.sddu-config/modules')), '用户配置 .sddu-config 顶层平级');
assert(existsSync(join(template, 'workspace/ROADMAP.md')), '用户产物 workspace 顶层平级');
assert(!existsSync(join(template, '.sddu/.sddu')), '双段名 .sddu/.sddu 归零');
assert(!existsSync(join(template, '.sddu/workspace')), 'workspace 不再寄居 .sddu/');
assert(!existsSync(join(template, 'workspace/.sddu-config')), '.sddu-config 不再寄居 workspace/');

const modulesDir = join(template, '.sddu/modules');
const modules = readdirSync(modulesDir).filter(d => !d.startsWith('.'));
assert(modules.length === 10, `模块目录 = 10（实际 ${modules.length}）`);
let contracts = 0;
for (const m of modules) {
  const cd = join(modulesDir, m, 'contracts');
  if (existsSync(cd)) contracts += readdirSync(cd).length;
}
assert(contracts === 31, `契约总数 = 31（实际 ${contracts}）`);

// ② 内核契约断言（phase 8 / status 5 + 十二字段）
console.log('\n[2] 内核契约');
const kernel = readFileSync(join(template, '.sddu/sddu.md'), 'utf8');
const phases = ['registered','discovered','specified','planned','tasked','builded','reviewed','validated'];
const statuses = ['tracked','completed','suspended','terminated','merged'];
assert(phases.every(p => kernel.includes(p)), 'phase 8 值齐');
assert(statuses.every(s => kernel.includes(s)), 'status 5 值齐');
for (const f of ['feature','featureId','name','version','phase','status','depth','childrens','phaseHistory','description','dependencies','suspendedUntil','mergedInto']) {
  if (!kernel.includes(f)) { assert(false, `front-matter 字段 ${f}`); }
}
// 零平台事实
assert(!/\.opencode|\.dsh|npm install|npx |tsc /.test(kernel), '内核零平台事实');

// ②b 钩子文件：仅注释、无生效内容（ADR-030）
console.log('\n[2b] 钩子注释性引导');
const hooks = [];
for (const m of readdirSync(join(template, '.sddu-config/modules'), { withFileTypes: true })) {
  if (m.isDirectory()) hooks.push(...readdirSync(join(template, '.sddu-config/modules', m.name), { withFileTypes: true }).filter(e => e.isFile() && e.name.endsWith('.md')).map(f => join(template, '.sddu-config/modules', m.name, f.name)));
}
assert(hooks.length === 20, `钩子文件 = 20（实际 ${hooks.length}）`);
let commentOnly = 0, withHeader = 0;
for (const h of hooks) {
  const text = readFileSync(h, 'utf8');
  const effective = text.split('\n').filter(l => !l.trim().startsWith('#')).join('').trim();
  if (effective === '') commentOnly++;
  if (text.includes('时机') && text.includes('留空') && text.includes('参考')) withHeader++;
}
assert(commentOnly === 20, `钩子文件仅注释无生效内容（${commentOnly}/20）`);
assert(withHeader === 20, `钩子注释头五要素齐（${withHeader}/20）`);

// ③ 安装范式断言（三分纪律）
console.log('\n[3] 安装范式（三分纪律）');
const tmp = mkdtempSync(join(tmpdir(), 'sddu-e2e-'));
try {
  execSync(`bash "${installScript}" "${tmp}/proj"`, { stdio: 'pipe' });
  assert(existsSync(join(tmp, 'proj/.sddu/sddu.md')), '安装后内核落位');
  assert(existsSync(join(tmp, 'proj/.agents/skills/sddu/SKILL.md')), '安装后入口索引落位');
  assert(existsSync(join(tmp, 'proj/workspace/ROADMAP.md')), '安装后 workspace 种子落位');
  assert(existsSync(join(tmp, 'proj/.sddu-config/modules/sddu-build/sddu-build-before.md')), '安装后 .sddu-config 落位');

  // 用户区字节级不变（重装不触碰）：先在用户区写入指纹文件，重装后哈希全量比对
  writeFileSync(join(tmp, 'proj/workspace/fingerprint.txt'), 'user-artifact-marker');
  writeFileSync(join(tmp, 'proj/.sddu-config/modules/sddu-build/sddu-build-before.md'), '# user edited\nmy rule\n');
  const wsBefore = hashTree(join(tmp, 'proj/workspace'));
  const cfgBefore = hashTree(join(tmp, 'proj/.sddu-config'));
  const bodyBefore = hashTree(join(tmp, 'proj/.sddu'));
  execSync(`bash "${installScript}" "${tmp}/proj"`, { stdio: 'pipe' });
  assert([...wsBefore].every(([k, v]) => hashTree(join(tmp, 'proj/workspace')).get(k) === v) && hashTree(join(tmp, 'proj/workspace')).size === wsBefore.size, 'workspace 重装逐字节不变（递归哈希）');
  assert([...cfgBefore].every(([k, v]) => hashTree(join(tmp, 'proj/.sddu-config')).get(k) === v) && hashTree(join(tmp, 'proj/.sddu-config')).size === cfgBefore.size, '.sddu-config 重装逐字节不变（递归哈希）');
  assert(hashTree(join(tmp, 'proj/.sddu')).get('sddu.md') === bodyBefore.get('sddu.md'), '本体重装可重建（内核一致）');

  // ④ 旧布局迁移断言（v6 布局 → 新布局）
  console.log('\n[4] 旧布局迁移（v6 → v6.1）');
  const old = join(tmp, 'oldproj');
  mkdirSync(join(old, '.sddu/workspace/specs-tree-root/my-feature'), { recursive: true });
  writeFileSync(join(old, '.sddu/workspace/ROADMAP.md'), 'OLD-ROADMAP');
  writeFileSync(join(old, '.sddu/workspace/specs-tree-root/my-feature/state.md'), 'OLD-STATE');
  mkdirSync(join(old, '.sddu/workspace/.sddu-config/modules/sddu-build'), { recursive: true });
  writeFileSync(join(old, '.sddu/workspace/.sddu-config/modules/sddu-build/sddu-build-before.md'), 'OLD-HOOK');
  mkdirSync(join(old, '.sddu/.sddu'), { recursive: true });
  writeFileSync(join(old, '.sddu/.sddu/sddu.md'), 'OLD-KERNEL');
  execSync(`bash "${installScript}" "${old}"`, { stdio: 'pipe' });
  assert(readFileSync(join(old, 'workspace/ROADMAP.md'), 'utf8') === 'OLD-ROADMAP', 'v6 迁移：产物 ROADMAP 无损');
  assert(readFileSync(join(old, 'workspace/specs-tree-root/my-feature/state.md'), 'utf8') === 'OLD-STATE', 'v6 迁移：specs-tree 无损');
  assert(readFileSync(join(old, '.sddu-config/modules/sddu-build/sddu-build-before.md'), 'utf8') === 'OLD-HOOK', 'v6 迁移：.sddu-config 出产物区且无损');
  assert(readFileSync(join(old, '.sddu/sddu.md'), 'utf8') === readFileSync(join(template, '.sddu/sddu.md'), 'utf8'), 'v6 迁移：旧本体废弃重建');
  assert(!existsSync(join(old, '.sddu/.sddu')) && !existsSync(join(old, '.sddu/workspace')), 'v6 迁移：旧嵌套结构清除');

  // ⑤ 冲突防护断言
  console.log('\n[5] workspace 冲突防护');
  const conflict = join(tmp, 'conflictproj');
  mkdirSync(join(conflict, 'workspace'), { recursive: true });
  writeFileSync(join(conflict, 'workspace/pnpm-workspace.yaml'), 'packages: []');
  let refused = false;
  try { execSync(`bash "${installScript}" "${conflict}"`, { stdio: 'pipe' }); }
  catch { refused = true; }
  assert(refused, '非 SDDU workspace → 安装拒绝');
  assert(readFileSync(join(conflict, 'workspace/pnpm-workspace.yaml'), 'utf8') === 'packages: []', '冲突目录内容未被改动');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(failures === 0 ? '\n== 结构回归通过 ==' : `\n== 结构回归失败 ${failures} 项 ==`);
process.exit(failures === 0 ? 0 : 1);
