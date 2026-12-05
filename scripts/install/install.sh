#!/usr/bin/env bash
# SDDU 安装器 — 纯复制粘贴器（零构建、零打包、零平台分支）
# 三分纪律（v6.1.0，ADR-029）：
#   .sddu/        本体      —— 删了重建（可再生的唯一权威）
#   .sddu-config/ 用户配置  —— 绝不触碰，仅缺失时初始化
#   workspace/    用户产物  —— 绝不触碰，仅缺失时初始化
# 用法: install.sh <目标项目目录>
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
TEMPLATE="$REPO_ROOT/sddu-project-template"

TARGET="${1:-}"
if [ -z "$TARGET" ]; then
  echo "用法: install.sh <目标项目目录>" >&2
  exit 1
fi

mkdir -p "$TARGET"

# ── 冲突防护：目标已存在非 SDDU 的 workspace/（FR-004）──
if [ -d "$TARGET/workspace" ] && [ -n "$(ls -A "$TARGET/workspace" 2>/dev/null)" ]; then
  if [ ! -d "$TARGET/workspace/specs-tree-root" ] && [ ! -d "$TARGET/workspace/docs-tree-root" ] && [ ! -f "$TARGET/workspace/ROADMAP.md" ]; then
    echo "[冲突] $TARGET/workspace 已存在且非 SDDU 工作空间（未发现 specs-tree-root / docs-tree-root / ROADMAP.md 特征）。" >&2
    echo "       拒绝覆盖/合并。请先改名或迁移该目录后重试。" >&2
    exit 1
  fi
fi

# ── 旧布局迁移（FR-003）：目标 .sddu/ 存在但非新布局（不含 sddu.md）──
if [ -d "$TARGET/.sddu" ] && [ ! -f "$TARGET/.sddu/sddu.md" ]; then
  STAMP="$(date +%Y%m%d%H%M%S)"
  BACKUP="$TARGET/.sddu-migration-backup-$STAMP"
  echo "[迁移] 检测到旧布局，整体备份到 $BACKUP"
  if ! cp -r "$TARGET/.sddu" "$BACKUP"; then
    echo "[回滚] 备份失败，中止安装（未改动目标）" >&2
    exit 1
  fi
  mkdir -p "$TARGET/workspace"
  if [ -d "$TARGET/.sddu/workspace" ]; then
    # v6 布局：.sddu/workspace（用户产物）→ workspace/；其内 .sddu-config → .sddu-config/
    cp -r "$TARGET/.sddu/workspace/." "$TARGET/workspace/" 2>/dev/null || true
  else
    # pre-v6 布局：旧 .sddu/ 下全部内容视为用户产物迁入 workspace/
    cp -r "$BACKUP/." "$TARGET/workspace/" 2>/dev/null || true
  fi
  if [ -d "$TARGET/workspace/.sddu-config" ] && [ ! -d "$TARGET/.sddu-config" ]; then
    mv "$TARGET/workspace/.sddu-config" "$TARGET/.sddu-config"
  fi
  # 旧本体整体废弃（可再生物，备份目录已留底）
  rm -rf "$TARGET/.sddu"
fi

# ── 本体重建：删了重拷（用户对 .sddu/ 的改动属越界使用，不保留）──
rm -rf "$TARGET/.sddu"
cp -r "$TEMPLATE/.sddu" "$TARGET/.sddu"

# ── 入口索引：仅更新 skills/sddu 子树，不触碰用户其他 skills ──
mkdir -p "$TARGET/.agents/skills"
rm -rf "$TARGET/.agents/skills/sddu"
cp -r "$TEMPLATE/.agents/skills/sddu" "$TARGET/.agents/skills/sddu"

# ── 用户区：仅在缺失时初始化（既有内容绝不覆盖）──
if [ ! -d "$TARGET/.sddu-config" ]; then
  cp -r "$TEMPLATE/.sddu-config" "$TARGET/.sddu-config"
fi
if [ ! -d "$TARGET/workspace" ]; then
  cp -r "$TEMPLATE/workspace" "$TARGET/workspace"
fi

echo "[完成] SDDU 已安装到 $TARGET"
echo "  本体:      $TARGET/.sddu/          (可删可重建)"
echo "  用户配置:  $TARGET/.sddu-config/   (绝不触碰)"
echo "  工作空间:  $TARGET/workspace/      (绝不触碰)"
echo "  入口索引:  $TARGET/.agents/skills/sddu/SKILL.md"
