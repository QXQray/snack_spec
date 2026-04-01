# Snake-114 遊戲規格書

## 1. 項目概述

### 1.1 項目名稱
Snake-114 - 經典貪喫蛇遊戲

### 1.2 項目描述
Snake-114 是一個使用純 JavaScript 實現的經典貪喫蛇遊戲。玩家通過方向鍵控制一條蛇在 30×30 的網格中移動，喫食物來增長身體和增加分數，同時避免與自身碰撞。遊戲採用邊界環繞機制，當蛇移出一側邊界時會從對側出現。

### 1.3 目標用戶
休閒遊戲愛好者，喜歡經典小遊戲的玩家

### 1.4 主要特性
- 經典貪喫蛇遊戲機制
- 自動難度遞增系統
- 邊界環繞設計
- 暫停/繼續功能
- 實時分數顯示

---

## 2. 遊戲規則

### 2.1 基本規則
- **遊戲目標**：喫掉儘可能多的食物來獲得高分
- **遊戲區域**：30×30 的方形網格
- **蛇的初始狀態**：
  - 位置：左上角（3個身體節段）
  - 初始方向：向右移動
  - 初始長度：3個節段
- **初始速度**：200毫秒/遊戲週期

### 2.2 遊戲機制

#### 2.2.1 蛇的移動
- 玩家使用方向鍵（↑↓←→）控制蛇的方向
- 蛇每個遊戲週期移動一個網格單位
- 蛇無法進行 180 度轉向（如正在向左移動，不能直接向右移動）
- 支持方向輸入緩衝，快速按鍵會被記錄並依次執行

#### 2.2.2 邊界環繞機制
- 蛇從一側邊界移出時會從對側進入
- 示例：蛇在 x=29 向右移動時會出現在 x=0
- 不存在"撞牆"事件，只有自撞會導致遊戲結束

#### 2.2.3 食物機制
- 食物隨機生成在網格的任意位置
- 當蛇的頭部接觸食物時：
  - 蛇增長1個節段
  - 分數增加1分
  - 新的食物隨機生成
  - 遊戲難度增加（速度加快）

#### 2.2.4 蛇的生長和衰減
- **生長**：蛇喫到食物時，身體增加一個新節段
- **衰減**：蛇移動時，如果未喫到食物，尾部會縮回一個節段
- 結果：蛇在喫食物時增長，移動時保持長度不變

### 2.3 碰撞檢測
- **碰撞條件**：蛇的頭部與身體任何節段重合
- **碰撞結果**：遊戲結束，顯示最終分數
- **注意**：由於邊界環繞，不存在與邊界碰撞

### 2.4 難度系統
- **難度遞增方式**：每喫一個食物，遊戲速度加快
- **速度調整**：遊戲週期間隔減少 2 毫秒
- **速度上限**：最少 10 毫秒/週期（限制最大速度）
- **初始速度**：200 毫秒/週期
- **效果**：遊戲進行越久，速度越快，難度越高

### 2.5 遊戲狀態

#### 2.5.1 運行中
- 蛇不斷移動
- 能接收玩家的方向輸入
- 可暫停遊戲

#### 2.5.2 暫停
- 蛇停止移動
- 保留當前遊戲狀態（蛇位置、分數、食物位置）
- 可繼續遊戲

#### 2.5.3 遊戲結束
- 蛇與自身碰撞
- 顯示最終分數
- 按開始按鈕可重新開始遊戲

---

## 3. 用戶界面

### 3.1 界面佈局

#### 3.1.1 遊戲區域
- **大小**：600×600 像素
- **網格**：30×30 單元格
- **單元格大小**：20×20 像素（含 1 像素間隔）
- **背景顏色**：深灰色 (#161616)
- **邊框**：白色邊框環繞整個遊戲區域

#### 3.1.2 遊戲元素視覺表示
- **蛇**：白色單元格
- **食物**：紅色單元格
- **空白格**：深灰色背景

#### 3.1.3 控制區
位於遊戲區域下方，包含：
- **開始按鈕**：初始化或重新開始遊戲
- **暫停按鈕**：暫停或繼續遊戲
- **分數顯示**：實時顯示當前分數（文字形式）

### 3.2 配色方案

| 元素 | 顏色代碼 | 用途 |
|------|---------|------|
| 背景 | #000000 | 整體頁面背景 |
| 遊戲板 | #161616 | 遊戲區域背景 |
| 蛇身 | #FFFFFF | 蛇的身體節段 |
| 食物 | #FF0000 | 食物 |
| 文字 | #FFFFFF | 分數和UI文字 |
| 邊框 | #FFFFFF | 遊戲板邊框和按鈕邊框 |

### 3.3 響應式設計
- 包含 viewport meta 標籤
- 頁面使用 flexbox 佈局
- 垂直居中水平居中顯示遊戲

---

## 4. 技術規格

### 4.1 技術棧
- **前端框架**：純 JavaScript（無框架依賴）
- **標記語言**：HTML5
- **樣式**：CSS3（包含 CSS 變量）
- **瀏覽器支持**：現代瀏覽器（支持 ES6 JavaScript）

### 4.2 文件結構
```
Snake-114/
├── index.html      # HTML 主文件
├── main.js         # JavaScript 遊戲邏輯
├── style.css       # CSS 樣式文件
└── 規格書.md       # 本文檔
```

### 4.3 核心數據結構

#### 4.3.1 蛇（snake）
```
snake: [
  { x: 2, y: 0 },  // 蛇頭
  { x: 1, y: 0 },
  { x: 0, y: 0 }   // 蛇尾
]
```
- 數組形式，從頭到尾存儲各節段座標
- 每個節段爲對象，包含 x、y 座標

#### 4.3.2 食物（food）
```
food: { x: 15, y: 15 }
```
- 對象形式，存儲單一食物位置

#### 4.3.3 方向（direction/nextDirection）
```
direction = { x: 1, y: 0 }    // 當前方向
nextDirection = { x: 1, y: 0 } // 下一方向
```
- 對象形式，存儲 x、y 分量
- x: 1 表示向右，-1 向左，0 不動
- y: 1 表示向下，-1 向上，0 不動

### 4.4 常數定義
- `GRID_SIZE = 30`：網格大小（30×30）
- 初始速度：200 毫秒
- 最小速度：10 毫秒
- 速度遞增：每次減少 2 毫秒

### 4.5 主要函數接口

| 函數名 | 參數 | 返回值 | 功能說明 |
|--------|------|--------|---------|
| `initBoard()` | 無 | 無 | 初始化遊戲網格，創建 900 個單元格 |
| `startGame()` | 無 | 無 | 初始化遊戲狀態並開始遊戲 |
| `gameLoop()` | 無 | 無 | 遊戲主循環，每個週期執行一次 |
| `moveSnake()` | 無 | 無 | 計算蛇的新頭部位置 |
| `wrapPosition(pos)` | pos: number | number | 處理邊界環繞邏輯 |
| `isCollision(head)` | head: {x,y} | boolean | 檢測碰撞 |
| `handleFood()` | 無 | 無 | 處理食物被喫的邏輯 |
| `randomFood()` | 無 | 無 | 生成隨機食物位置 |
| `drawSnake()` | 無 | 無 | 在網格中繪製蛇 |
| `drawFood()` | 無 | 無 | 在網格中繪製食物 |
| `clearBoard()` | 無 | 無 | 清除網格上的蛇和食物 |
| `togglePause()` | 無 | 無 | 切換遊戲暫停狀態 |

### 4.6 事件綁定

| 事件 | 監聽器 | 觸發函數 | 說明 |
|------|--------|---------|------|
| keydown | window | 更新 nextDirection | 方向鍵控制 |
| click | startBtn | startGame() | 開始遊戲 |
| click | pauseBtn | togglePause() | 暫停/繼續遊戲 |

---

## 5. 玩法流程

### 5.1 遊戲流程圖
```
開始
  ↓
顯示遊戲界面
  ↓
玩家按開始按鈕
  ↓
初始化蛇、食物、分數
  ↓
遊戲循環 ← ← ← ← ← ↓
  ↓              ↑
蛇移動          是否暫停
  ↓              ↑
檢測碰撞 → → → → ┘
  ↓
  └─→ 自撞？─→ 是 → 遊戲結束 → 顯示分數
      ↓
      否
      ↓
  檢查是否喫食物
      ↓
      是 → 增長、增分、加速、生成新食物
      ↓
      否 → 保持原體長
      ↓
      重繪遊戲界面
      ↓
      循環繼續
```

### 5.2 關鍵操作

| 操作 | 說明 | 效果 |
|------|------|------|
| 按方向鍵 | 改變蛇的移動方向 | 蛇下一週期按新方向移動 |
| 按開始按鈕 | 啓動或重啓遊戲 | 初始化遊戲狀態，蛇開始移動 |
| 按暫停按鈕 | 暫停或繼續遊戲 | 遊戲狀態凍結或恢復 |

---

## 6. 性能與限制

### 6.1 性能指標
- **最大網格大小**：30×30（900 個單元格）
- **幀率**：由遊戲速度控制（初始 200ms，最快 10ms）
- **內存佔用**：極小（只存儲蛇位置、食物位置、遊戲狀態）

### 6.2 技術限制
- **瀏覽器兼容性**：需要支持 ES6 JavaScript 的現代瀏覽器
- **分辨率**：優化爲 600×600 像素的固定遊戲區域
- **同步性**：單線程遊戲循環，不支持多人或網絡功能

---

## 7. 輸入/輸出規範

### 7.1 輸入方式
- **鍵盤輸入**：
  - ↑（ArrowUp）：蛇向上移動
  - ↓（ArrowDown）：蛇向下移動
  - ←（ArrowLeft）：蛇向左移動
  - →（ArrowRight）：蛇向右移動
- **鼠標輸入**：
  - 開始按鈕：左鍵單擊
  - 暫停按鈕：左鍵單擊

### 7.2 輸出方式
- **視覺反饋**：
  - 遊戲網格實時顯示蛇和食物
  - 分數實時更新
  - 按鈕按下時顏色反轉（懸停效果）
- **遊戲狀態顯示**：
  - 分數顯示在控制區
  - 遊戲結束時，玩家可通過重啓遊戲瞭解結束狀態

---

## 8. 測試需求

### 8.1 功能測試
- [ ] 蛇能正確移動並響應方向鍵輸入
- [ ] 邊界環繞工作正常（蛇移出一側出現在另一側）
- [ ] 蛇與自身碰撞時遊戲結束
- [ ] 蛇喫到食物時正確增長
- [ ] 分數在喫到食物時正確增加
- [ ] 遊戲速度隨着食物數遞增而加快
- [ ] 暫停/繼續按鈕工作正常
- [ ] 開始按鈕能正確重啓遊戲

### 8.2 邊界條件測試
- [ ] 蛇從左邊界進出
- [ ] 蛇從右邊界進出
- [ ] 蛇從上邊界進出
- [ ] 蛇從下邊界進出
- [ ] 防止蛇 180 度轉向
- [ ] 處理快速連續的方向輸入

### 8.3 用戶界面測試
- [ ] 遊戲界面在不同屏幕分辨率下顯示正確
- [ ] 按鈕可點擊並提供視覺反饋
- [ ] 分數顯示清晰可讀

---

## 9. 版本歷史與更新計劃

### 9.1 當前版本
- **版本號**：1.0
- **發佈日期**：2026年4月
- **狀態**：完成

### 9.2 已實現功能
- 完整的貪喫蛇遊戲邏輯
- 邊界環繞機制
- 自動難度遞增
- 暫停/繼續功能
- 實時分數顯示

### 9.3 未來改進方向
- [ ] 添加高分排行榜
- [ ] 實現多種難度級別
- [ ] 添加音效和背景音樂
- [ ] 支持移動設備控制（觸屏）
- [ ] 添加特殊道具（加速、減速、臨時無敵等）
- [ ] 實現存檔與加載功能
- [ ] 多人對戰模式探索

---

## 11. 代碼分析與實現細節

### 11.1 初始化流程

#### 頁面加載時的初始化

```javascript
// 頁面加載完成，立目執行（在文件末尾）
initBoard();

// initBoard() 函數：創建 30×30 的網格
function initBoard() {
  board.innerHTML = '';  // 清空舊內容
  
  // 創建 900 個單元格 div
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.x = x;     // 保存 x 座標屬性
      cell.dataset.y = y;     // 保存 y 座標屬性
      board.appendChild(cell);
    }
  }
}

// 結果：HTML 中的 gameBoard 現在包含 900 個 div，組成 30×30 網格
```

#### 遊戲啓動時的初始化

```javascript
function startGame() {
  clearInterval(gameInterval);  // 清除之前的計時器（如果有）
  initBoard();                  // 重新創建棋盤
  
  // 初始化蛇：左上角，長度 3，向右排列
  snake = [
    { x: 2, y: 0 },  // 頭
    { x: 1, y: 0 },  // 中
    { x: 0, y: 0 }   // 尾
  ];
  
  // 初始方向：向右（x 增加）
  direction = { x: 1, y: 0 };
  nextDirection = { ...direction };  // 淺複製防止引用問題
  
  // 隨機生成食物
  food = randomFood();
  
  // 重置分數和速度
  score = 0;
  speed = 200;  // 毫秒
  isRunning = true;
  
  // 更新 UI
  document.getElementById('score').textContent = `分數：${score}`;
  
  // 啓動遊戲循環：每 200 毫秒執行一次 gameLoop
  gameInterval = setInterval(gameLoop, speed);
}
```

### 11.2 遊戲循環的執行流程

#### 時間線示例

```
時間軸（毫秒）：
     0      200      400      600      800
     |       |        |        |        |
     ▼       ▼        ▼        ▼        ▼
  gameLoop gameLoop gameLoop gameLoop gameLoop
     │        │        │        │        │
  update   update   update   update   update
     │        │        │        │        │
  draw     draw     draw     draw     draw

每個 gameLoop 執行時：
1. 調用 update() 更新遊戲邏輯
2. 調用 draw() 渲染畫面

如果在第 2 個週期喫到食物，速度從 200ms 變爲 198ms，之後的週期間隔變短
```

#### update() 執行細節

```javascript
function update() {
  // 第 1 步：計算新蛇頭位置
  const newHead = moveSnake();
  
  // moveSnake() 做了什麼？
  // 1. 更新 direction = nextDirection（應用緩衝的輸入）
  // 2. 取得蛇頭：snake[0]
  // 3. 計算新位置：頭.x + 方向.x，頭.y + 方向.y
  // 4. 應用邊界環繞：wrapPosition()
  // 返回新頭部座標
  
  // 第 2 步：檢查碰撞
  if (isCollision(newHead)) {
    // isCollision() 檢查新頭是否與蛇的任意節段重合
    // 使用 Array.some() 方法（有一個命中就返回 true）
    clearInterval(gameInterval);
    isRunning = false;
    alert('遊戲結束');
    return;  // 立即返回，跳過後續步驟
  }
  
  // 第 3 步：添加新頭
  snake.unshift(newHead);
  // unshift() 在數組開頭添加元素
  
  // 第 4 步：處理食物
  if (!handleFood(newHead)) {
    // 如果沒喫到食物，移除尾部
    snake.pop();
    // pop() 移除數組最後一個元素
  }
  // 如果喫到食物，handleFood() 返回 true，不執行 pop()
  // 蛇就增長一節
}
```

#### draw() 執行細節

```javascript
function draw() {
  // 第 1 步：清除舊的視覺效果
  clearBoard();
  // 移除所有 .cell 上的 'snake' 和 'food' 類
  
  // 第 2 步：繪製食物
  drawFood();
  // 在食物位置的 cell 添加 'food' 類
  // CSS 中 .food { background: red; } 會自動顯示爲紅色
  
  // 第 3 步：繪製蛇
  drawSnake();
  // 遍歷蛇數組，爲每個節段的 cell 添加 'snake' 類
  // CSS 中 .snake { background: white; } 會自動顯示爲白色
}
```

### 11.3 核心算法分析

#### 邊界環繞算法

```javascript
function wrapPosition({ x, y }) {
  // 模運算算法
  // 方法 1：使用 if 語句（簡潔易懂）
  if (x < 0) x = GRID_SIZE - 1;
  if (x >= GRID_SIZE) x = 0;
  if (y < 0) y = GRID_SIZE - 1;
  if (y >= GRID_SIZE) y = 0;
  
  // 方法 2：使用模運算（更數學）
  x = ((x % GRID_SIZE) + GRID_SIZE) % GRID_SIZE;
  y = ((y % GRID_SIZE) + GRID_SIZE) % GRID_SIZE;
  
  // 方法 1 更容易理解，所以代碼使用方法 1
}

// 示例
wrapPosition({ x: 30, y: 0 });   // { x: 0, y: 0 }
wrapPosition({ x: -1, y: 0 });   // { x: 29, y: 0 }
wrapPosition({ x: 15, y: 29 });  // { x: 15, y: 29 }
```

#### 碰撞檢測算法

```javascript
function isCollision({ x, y }) {
  // 檢查新位置是否與蛇的任意節段重合
  // 使用 Array.some() 方法，有一個元素滿足條件就返回 true
  return snake.some(seg => seg.x === x && seg.y === y);
}

// 等價的實現方式
function isCollision_alternative({ x, y }) {
  for (let seg of snake) {
    if (seg.x === x && seg.y === y) {
      return true;
    }
  }
  return false;
}

// 時間複雜度：O(n)，其中 n 是蛇的長度
// 隨着蛇越來越長，檢查時間也越來越長
```

#### 轉向防護算法

```javascript
function handleKey(e) {
  const dirs = {
    ArrowUp:    { x: 0, y: -1 },
    ArrowDown:  { x: 0, y: 1 },
    ArrowLeft:  { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
  };
  
  const newDir = dirs[e.code];
  
  // 防止 180 度轉向的關鍵邏輯
  if (newDir && (newDir.x + direction.x !== 0 || newDir.y + direction.y !== 0)) {
    nextDirection = newDir;
  }
}

// 防護原理
// 假設當前向右：direction = {x: 1, y: 0}
// 
// 如果按左鍵：newDir = {x: -1, y: 0}
//   檢查：newDir.x + direction.x = -1 + 1 = 0
//         newDir.y + direction.y = 0 + 0 = 0
//   兩個和都是 0，說明方向相反 → 不執行轉向！
//
// 如果按上鍵：newDir = {x: 0, y: -1}
//   檢查：newDir.x + direction.x = 0 + 1 = 1 （不是 0）
//   至少一個不是 0，允許轉向 → nextDirection = newDir
```

### 11.4 性能考慮

#### 時間複雜度分析

| 函數 | 複雜度 | 說明 |
|------|--------|------|
| gameLoop() | O(n) | n = 蛇長度 |
| update() | O(n) | 調用 isCollision() |
| moveSnake() | O(1) | 常數操作 |
| isCollision() | O(n) | 需遍歷蛇的所有節段 |
| handleFood() | O(1) | 簡單比較 |
| draw() | O(n) | 需遍歷蛇的所有節段 |
| drawSnake() | O(n) | 需遍歷蛇的所有節段 |
| drawFood() | O(1) | 常數操作 |

#### 優化建議

1. **碰撞檢測優化**（當蛇很長時）
```javascript
// 原方法：檢查所有節段（O(n)）
function isCollision({ x, y }) {
  return snake.some(seg => seg.x === x && seg.y === y);
}

// 優化：只檢查身體（蛇頭不需要檢查自己）
function isCollision_optimized({ x, y }) {
  // 從索引 1 開始，跳過蛇頭
  return snake.slice(1).some(seg => seg.x === x && seg.y === y);
}
```

2. **使用集合優化查詢**（當蛇非常長時）
```javascript
// 使用 Set 存儲蛇的位置，查詢時間從 O(n) 減少到 O(1)
const snakeSet = new Set(snake.map(seg => `${seg.x},${seg.y}`));

function isCollision_fast({ x, y }) {
  return snakeSet.has(`${x},${y}`);
}

// 但需要在每次蛇移動時更新 Set，權衡收益和成本
```

### 11.5 DOM 操作分析

#### querySelector 和 dataset 的配合

```javascript
// 爲什麼使用 data-* 屬性？
// 1. 語義清晰：表明這是數據，不是呈現相關
// 2. 查詢方便：可以用 [data-x="5"] 選擇器快速查找

// 創建單元格時：
const cell = document.createElement('div');
cell.dataset.x = 5;
cell.dataset.y = 10;
// 在 HTML 中實際顯示爲：<div data-x="5" data-y="10"></div>

// 查詢單元格時：
const targetCell = document.querySelector('[data-x="5"][data-y="10"]');
// [data-x="5"] 選擇所有 data-x 屬性值爲 5 的元素
// [data-y="10"] 進一步篩選 data-y 屬性值爲 10 的元素
// 兩個條件同時滿足時才被選中
```

#### 批量操作的效率

```javascript
// 在 clearBoard() 中
document.querySelectorAll('.cell').forEach(c => {
  c.classList.remove('snake', 'food');
});

// querySelectorAll 返回一個 NodeList（類似數組）
// forEach 遍歷每個元素，移除類名
// 效率：O(n)，其中 n = 900（所有單元格）

// 可能的優化（如果需要的話）：
// 使用 CSS 僞類而不是類來控制樣式
// 或者使用虛擬 DOM 框架（如 React）來優化渲染
```

### 11.6 事件處理流程

#### 鍵盤事件流

```
用戶按鍵
   │
   ▼
window.addEventListener('keydown', handleKey)
   │
   ▼
handleKey(e) 被觸發
   │
   ├─ 解析按鍵：e.code (例如 "ArrowUp")
   │
   ├─ 查表獲取新方向：newDir = dirs[e.code]
   │
   ├─ 檢查轉向合法性
   │
   └─ 更新 nextDirection（如果合法）
   
等待下一個 gameLoop 週期

   ▼
gameLoop() 執行
   │
   ├─ update()
   │  │
   │  └─ direction = nextDirection  ← 這裏應用了用戶輸入
   │     moveSnake()  ← 使用更新後的方向計算新頭
   │
   └─ draw()  ← 顯示新位置
```

#### 按鈕事件流

```javascript
// 開始按鈕
document.getElementById('startBtn').addEventListener('click', startGame);
// 點擊 → startGame() 執行 → 遊戲啓動

// 暫停按鈕
document.getElementById('pauseBtn').addEventListener('click', togglePause);
// 點擊 → togglePause() 執行 → 計時器啓用/禁用

function togglePause() {
  if (!isRunning) return;  // 遊戲未運行時忽略
  
  if (gameInterval) {
    // 如果有計時器在運行，清除它（暫停）
    clearInterval(gameInterval);
    gameInterval = null;
  } else {
    // 如果沒有計時器（已暫停），重新創建（恢復）
    gameInterval = setInterval(gameLoop, speed);
  }
}
```

---

## 10. 附錄

### 10.1 座標系說明
- **原點**：遊戲網格左上角 (0, 0)
- **X 軸**：從左到右增加，範圍 0-29
- **Y 軸**：從上到下增加，範圍 0-29
- **示例**：位置 (5, 10) 表示第11行第6列的單元格

### 10.2 CSS 變量定義
```css
--primary: #ffffff    /* 主顏色（白色）*/
--accent: #ff0000     /* 強調色（紅色）*/
--background: #000000 /* 背景色（黑色）*/
--board-bg: #161616   /* 遊戲板背景色 */
```

### 10.3 遊戲週期說明
- 遊戲週期（Tick）：遊戲執行一次完整循環的時間單位
- 初始週期：200 毫秒
- 每次進食減少 2 毫秒
- 最小週期：10 毫秒

---

**文檔編制日期**：2026年4月1日  
**文檔版本**：1.0  
**作者**：GitHub Copilot
