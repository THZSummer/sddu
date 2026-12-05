#!/usr/bin/env bash
# SDDU 安装器 — 纯复制粘贴器（零构建、零打包、零平台分支）
# 三分纪律（v6.3.0，ADR-035/036）：
#   能力层 = skills 根下 12 个平级 sddu* skill 目录 —— 删了重建（可再生）
#   .sddu-config/  用户配置 —— 绝不触碰，仅缺失时初始化
#   workspace/     用户产物 —— 绝不触碰，仅缺失时初始化
# 用法: install.sh <目标项目目录>
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
TEMPLATE="$REPO_ROOT/sddu-project-template"
SKILLS_SRC="$TEMPLATE/.agents/skills"

if [ ! -d "$SKILLS_SRC/sddu" ]; then
  echo "[错误] 模板缺失：$SKILLS_SRC/sddu 不存在（请在 SDDU 仓库内运行本脚本）" >&2
  exit 1
fi

TARGET="${1:-}"
if [ -z "$TARGET" ]; then
  echo "用法: install.sh <目标项目目录>" >&2
  exit 1
fi
mkdir -p "$TARGET"

SKILLS_DIR="$TARGET/.agents/skills"
CONFIG_DIR="$TARGET/.sddu-config"
WORKSPACE_DIR="$TARGET/workspace"

# ── 冲突防护：目标已存在非 SDDU 的 workspace/ ──
if [ -d "$WORKSPACE_DIR" ] && [ -n "$(ls -A "$WORKSPACE_DIR" 2>/dev/null)" ]; then
  if [ ! -d "$WORKSPACE_DIR/specs-tree-root" ] && [ ! -d "$WORKSPACE_DIR/docs-tree-root" ] && [ ! -f "$WORKSPACE_DIR/ROADMAP.md" ]; then
    echo "[冲突] $WORKSPACE_DIR 已存在且非 SDDU 工作空间（未发现 specs-tree-root / docs-tree-root / ROADMAP.md 特征）。" >&2
    echo "       拒绝覆盖/合并。请先改名或迁移该目录后重试。" >&2
    exit 1
  fi
fi

STAMP="$(date +%Y%m%d%H%M%S)"

# ── 旧布局迁移（v6.1/v6.2：.sddu/ 本体 + .sddu-config/modules/ 配置）──
if [ -d "$TARGET/.sddu" ]; then
  BACKUP="$TARGET/.sddu-migration-backup-$STAMP"
  if [ -f "$TARGET/.sddu/sddu.md" ]; then
    # v6.1/v6.2 布局：能力层在 .sddu/，配置在 .sddu-config/modules/
    echo "[迁移] 检测到 v6.1/v6.2 布局（.sddu/），整体备份到 $BACKUP"
    cp -r "$TARGET/.sddu" "$BACKUP" || { echo "[回滚] 备份失败，中止安装（未改动目标）" >&2; exit 1; }
  else
    # pre-v6 布局：.sddu/ 为旧本体，可能含 .sddu/workspace 产物
    echo "[迁移] 检测到旧布局，整体备份到 $BACKUP"
    cp -r "$TARGET/.sddu" "$BACKUP" || { echo "[回滚] 备份失败，中止安装（未改动目标）" >&2; exit 1; }
    mkdir -p "$WORKSPACE_DIR"
    if [ -d "$TARGET/.sddu/workspace" ]; then
      cp -r "$TARGET/.sddu/workspace/." "$WORKSPACE_DIR/" 2>/dev/null || true
    else
      cp -r "$BACKUP/." "$WORKSPACE_DIR/" 2>/dev/null || true
    fi
    if [ -d "$WORKSPACE_DIR/.sddu-config" ] && [ ! -d "$CONFIG_DIR" ]; then
      mv "$WORKSPACE_DIR/.sddu-config" "$CONFIG_DIR"
    fi
  fi
  # 旧本体整体废弃（可再生物，备份目录已留底）
  rm -rf "$TARGET/.sddu"
fi

# ── 配置镜像迁移（v6.2 → v6.3）：.sddu-config/modules/<skill>/<skill>-{before,after}.md → .sddu-config/<skill>/{before,after}.md ──
if [ -d "$CONFIG_DIR/modules" ]; then
  echo "[迁移] .sddu-config/modules → .sddu-config/<skill>/（钩子内容无损保留）"
  for d in "$CONFIG_DIR"/modules/*/; do
    [ -d "$d" ] || continue
    name="$(basename "$d")"
    mkdir -p "$CONFIG_DIR/$name"
    for side in before after; do
      src="$d/$name-$side.md"
      dst="$CONFIG_DIR/$name/$side.md"
      if [ -f "$src" ]; then
        if [ ! -f "$dst" ]; then
          cp "$src" "$dst"
        else
          cp "$src" "$dst.bak-$STAMP" 2>/dev/null || true
        fi
      fi
    done
    if [ -d "$d/contracts" ] && [ -n "$(ls -A "$d/contracts" 2>/dev/null)" ]; then
      mkdir -p "$CONFIG_DIR/$name/contracts"
      cp -r "$d/contracts/." "$CONFIG_DIR/$name/contracts/"
    fi
  done
  rm -rf "$CONFIG_DIR/modules"
fi

# ── 能力层重建：仅 sddu* skill 目录（不动宿主其他 skill）──
mkdir -p "$SKILLS_DIR"
for src in "$SKILLS_SRC"/sddu*; do
  [ -d "$src" ] || continue
  name="$(basename "$src")"
  rm -rf "$SKILLS_DIR/$name"
  cp -r "$src" "$SKILLS_DIR/$name"
done

# ── 用户区：仅在缺失时初始化（既有内容绝不覆盖）──
if [ ! -d "$CONFIG_DIR" ]; then
  cp -r "$TEMPLATE/.sddu-config" "$CONFIG_DIR"
fi
if [ ! -d "$WORKSPACE_DIR" ]; then
  cp -r "$TEMPLATE/workspace" "$WORKSPACE_DIR"
fi

echo "[完成] SDDU 已安装到 $TARGET"
echo "  能力层:    $SKILLS_DIR/sddu*        (12 个平级 skill，可删可重建)"
echo "  用户配置:  $CONFIG_DIR/              (绝不触碰)"
echo "  工作空间:  $WORKSPACE_DIR/           (绝不触碰)"
echo "  内核入口:  $SKILLS_DIR/sddu/SKILL.md"
