# 西门子 Table Task 需求整理
日期：2026-06-01  
来源：
1. 原始文件：`2026-06-01-西门子-Table_task-胡正.pdf`
2. 用户提供的分段截图
3. 当前已落盘截图：`2026-06-01-西门子-Table_task-截图-6.png`

说明：
- 本文档仅用于提取和整理题目需求，不包含实现方案。
- 需求内容优先按截图原文整理，避免遗漏。
- 其中 AC7、AC8 和 Deliverables 已通过最后一张补充截图补全。

## 一、背景
这是一个简化版的变量表编辑器任务，参考西门子 `TIA Portal` 的变量表界面。

同时，从截图上下文可以明确看出，该变量表并不是孤立存在，而是位于 `IEC 61131-3` 编程环境中的 `LAD (Ladder Diagram, 梯形图)` / `Block Editor` 工作区内。

截图中的明显信号包括：
1. `Block_1`
2. `Network 1 / Network 2`
3. 梯形图左右母线
4. 触点与线圈图形
5. `#start / #stop / #running` 这类变量引用
6. `Input / Output / InOut / Static / Temp` 这类变量分区

因此，更准确的产品背景应理解为：

> 当前任务是 LAD / Block Editor 上下文中的“简化版变量表编辑器”，而不是一个脱离工业编程环境的普通网页表格。

题目要求：
> Try to implement a simplified variable table editor that supports adding, deleting, modifying, and viewing variables.

## 二、核心功能
题目列出的核心功能如下：

1. Table Management: Display a list of variables, including `name`, `data type`, `default value`, and `comment`.
2. Data Operations: Support adding rows, deleting rows, and editing cell content.
3. Data Validation: Validate uniqueness of names, data type, and default value format.
4. Support two data types: `BOOL` and `INT (32-bit signed integer)`.

## 三、技术要求
题目列出的 Technical Requirements 如下：

1. Use `React + TypeScript`
2. You may use any table component library (e.g., `ag-Grid`, `react-table`, `antd Table`, etc.)
3. You may use any CSS framework and component library
4. Use any state management solution (`Mobx`, `Redux`, `Zustand`, etc., your choice)
5. Clear code structure, clear component responsibilities
6. You may use any AI assistant tools
7. You may use any test framework (e.g., `jest`, `vitest`, `playwright`)

## 四、Simulation Story Card
截图中的示例表头为：

- `Index`
- `Name`
- `Datatype`
- `Default Value`
- `Comment`

截图中的示例数据为：

1. `1 | Start | BOOL | true | system start`
2. `2 | Stop | BOOL | true |`
3. `3 | Count | INT | 123 | count number`

说明：
- 这部分更像示例故事卡，不等于页面初始化必须带这三条数据。
- 因为 AC1 明确要求页面加载时显示空表。

## 五、截图与 AC 的范围差异说明
需要明确区分“截图中的完整产品上下文”和“本次 AC 要求的简化实现范围”。

### 1. 截图展示的是更完整的真实产品界面
截图中除了变量表，还包含：
1. `LAD` 梯形图编辑区域
2. `Network` 级别的程序编辑区域
3. 更完整的变量分区结构，如 `Input / Output / InOut / Static / Temp`
4. 更多变量列，例如：`Retain`、`Accessible ...`、`Writable ...`、`Visible in ...`、`Setpoint`、`Supervision`

### 2. AC 只要求其中的一个最小子集
本次 AC 明确要求实现的是一个简化版变量表，仅保留以下核心列：
1. `Index`
2. `Name`
3. `Data Type`
4. `Default Value`
5. `Comment`

### 3. 当前实现边界
本次任务不要求实现以下完整产品能力：
1. `IEC 61131-3 LAD` 梯形图绘制或编辑
2. `Network` 逻辑编辑
3. 触点、线圈、母线图元编辑
4. 完整变量分区树结构
5. 扩展列如 `Retain / Writable / Supervision`

### 4. 但实现风格需要尊重产品上下文
虽然功能范围被简化，但实现仍应尽量体现以下上下文特征：
1. 工业编程工具工作区风格
2. 高密度、稳定网格布局
3. 原位编辑
4. 工程配置表而非普通数据展示页的气质

## 六、验收标准
### AC 1: Table Display

Given:
- the variable table editor page is opened

When:
- the page is loaded

Then:
1. Display an empty table with the following columns:
   `Index`, `Name`, `Data Type`, `Default Value`, `Comment`
2. `Index` column is read-only and auto-generated
3. Show `Add Row` and `Delete Row` buttons

### AC 2: Add Variable Row

Given:
- the table is empty or has data

When:
- the user clicks the `Add Row` button

Then:
1. Add a new row at the end of the table
2. All fields (`name`, `data type`, `default value`, `comment`) in the new row are empty by default
3. `Index` is auto-generated as current max index `+ 1`

### AC 3: Delete Variable Row

Given:
- the table has at least one row

When:
- the user selects a row and clicks the `Delete Row` button

Then:
1. The row is deleted from the table
2. Indexes of subsequent rows are recalculated automatically

### AC 4: Edit Variable Name

Given:
- the table has data rows

When:
- the user clicks the name cell and enters a new name

Then:
1. If the input is empty, revert to the original value and show an error prompt
2. If the input name already exists in the table (case-insensitive), show an error `Name already exists` and do not allow saving
3. If the input name is unique and not empty, save successfully

Example:
1. Table already has `counter`
2. User enters `Counter` -> show error prompt
3. User enters `newCounter` -> save successfully

### AC 5: Select Data Type

When:
- the user double click the data type cell

Then:
1. Show a dropdown with two options: `BOOL` and `INT`
2. After selection, the cell displays the selected type

And When:
- the user switches the data type

Then:
1. The default value cell is automatically updated to the default value of the new type
2. Rule: `BOOL -> TRUE`, `INT -> 0`

Example:
1. Current type is `BOOL`, default value is `TRUE`
2. User changes type to `INT` -> default value automatically changes to `0`

### AC 6: Edit BOOL Default Value

Given:
- a variable row with data type `BOOL`

When:
- the user clicks the default value cell and enters a value

Then:
1. Accept input: `true`, `false`, `TRUE`, `FALSE` (case-insensitive)
2. Display format is unified as uppercase: `TRUE` or `FALSE`
3. If other values are entered, show an error prompt

Example:
1. User enters `TRUE` -> display `TRUE`
2. User enters `false` -> display `FALSE`
3. User enters `yes` -> show an error prompt

### AC 7: Edit INT Default Value

Given:
- a variable row with data type `INT`

When:
- the user clicks the default value cell and enters a value

Then:
1. Accept input: integer, range `-2147483648` to `2147483647`
2. If input is not an integer or out of range, show an error prompt

Example:
1. User enters `42` -> save successfully
2. User enters `3.14` -> show an error prompt
3. User enters `9999999999` -> show an error prompt (out of range)

### AC 8: Edit Comment

Given:
- the table has data rows

When:
- the user clicks the comment cell and enters text

Then:
1. Accept any text input
2. The value can be empty

## 七、交付物
题目列出的 Deliverables 如下：

### Source Code
1. Complete runnable project source code (`remove node_modules`)
2. `README.md`: Include how to run the project and project structure explanation

另外还有一条交付要求：
> Please upload the project to github or other code manage platform.

## 八、当前已确认的约束与注意点
从题目原文可以明确得出的约束：
1. 初始页面应为空表，不是预填示例数据。
2. `Index` 列只读，且自动生成。
3. `Delete Row` 依赖“选中一行”这一交互前提。
4. `Name` 唯一性校验大小写不敏感。
5. 切换 `Data Type` 时，`Default Value` 必须被自动重置，不是保留旧值。
6. `BOOL` 默认值显示格式必须统一为大写。
7. `INT` 必须满足 32 位有符号整数范围。
8. `Comment` 不做格式限制，允许空值。

## 九、实现补充约束
以下内容属于当前实现阶段明确补充的产品约束，用于保证变量表的可用性和交互稳定性：

1. 表格列宽需要固定，避免新增、编辑、切换输入态时列宽跳动。
2. 表格应使用稳定的列布局策略，编辑态输入框不应挤压其他列。
3. 当内容超出列宽时，应优先通过列内裁剪、滚动或省略处理，而不是让整行布局频繁变化。

## 十、基于截图 1 的隐含需求补充
从 `截图-1` 中可以明确提炼出一组虽然题面未逐条写明、但实现时应尽量贴近的界面与交互约束：

1. 该表格应体现“桌面工业软件配置表”风格，而不是普通网页后台卡片表格。
2. 表格整体应以高信息密度、低干扰视觉为主，行高、内边距、字号都应偏紧凑。
3. 表头和单元格应保持强对齐关系，优先突出扫描效率，而不是视觉装饰。
4. 列宽应预先定义并保持稳定，用户编辑单元格时不应导致整列表重新分配宽度。
5. 编辑行为应尽量采用原位编辑，输入控件应贴合单元格，不应呈现明显脱离网格的大块表单样式。
6. 空单元格也应保持完整的网格结构，不能因为空值而破坏布局稳定性。
7. 占位提示文案应克制，不能因为 placeholder 过长而影响列宽、对齐或扫描效率。
8. 表格视觉上应弱化大圆角、大阴影和强卡片感，更接近工作区中的固定网格面板。
9. 单元格内容超长时，应优先使用裁剪、省略或受控滚动，而不是扩展列宽。
10. 当前任务虽然是简化版变量表，但实现气质应尽量靠近“工程配置工具”，而不是普通数据展示页。

## 十一、附件记录
已在目录中保留以下原始材料：

1. `2026-06-01-西门子-Table_task-胡正.pdf`
2. `2026-06-01-西门子-Table_task-截图-6.png`

另外，聊天记录中还包含多张分段截图，内容已完整吸收进本文档。

## 十二、内部补充实现约束（2026-06-01）
以下内容为本轮新增并已确认的内部补充要求，用于指导实现细节，但不视为题目图片中的官方 AC：

### 1. 表单验证模块
1. `BOOL` 类型的默认值合法值只包括：`TRUE`、`FALSE`、空值。
2. `BOOL` 类型应优先使用受限选项输入，避免录入任意非法文本。
3. `number` 类型字段只允许输入数字内容。
4. 在当前题目范围内，`INT` 默认值编辑继续要求“仅允许整数”。
5. 非法输入不能直接保存，需给出明确提示。

### 2. 失焦保存提示
1. 用户进入单元格编辑态后，如果内容发生变化，在失去焦点时需要提示是否保存。
2. 该提示用于防止误操作离开编辑态后修改无感丢失。
3. 用户确认保存时，执行当前字段对应的校验与保存逻辑。
4. 用户选择不保存时，恢复进入编辑前的原值并退出编辑态。

### 3. 与原始 AC 的关系说明
1. 本节内容不是题目图片中的官方 AC，不编号。
2. 本节仅作为当前实现阶段的内部补充约束，用于指导交互和校验细节。
3. 题目原始 AC 仍然以图片和原始材料为准。
4. 如后续实现与图片原始 AC 冲突，应优先回退到图片原始要求。
