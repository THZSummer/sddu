# sddu-discovery before 钩子（用户自有文件，SDDU 安装/升级绝不覆盖）
#
# 时机：执行 discovery 阶段（问题挖掘）指令之前，由入口读取本文件。
# 用法：将你的自定义指令/约束/偏好写在下方——它们会作为附加上下文注入该阶段执行。
#       写「必须 / 禁止 / 偏好」类规则效果最好。
# 留空：本文件保持只有注释 = 无钩子（默认行为，零副作用）。
# 参考：.sddu/modules/sddu-discovery/sddu-discovery.md（该阶段职责与流程）
