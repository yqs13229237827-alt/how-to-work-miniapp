## 1. 架构设计
```mermaid
flowchart LR
    A["微信小程序风格前端"] --> B["React 页面层"]
    B --> C["Zustand 状态层"]
    B --> D["Express API 层"]
    D --> E["Mock Repository / SQLite 适配层"]
    D --> F["分享与结果计算服务"]
    E --> G["测试题库数据"]
    E --> H["用户结果数据"]
    E --> I["社区动态数据"]
    E --> J["知识库与工具模板数据"]
    E --> K["积分成就与打卡数据"]
```

## 2. 技术说明
- 前端：React 18 + TypeScript + Vite + Tailwind CSS + React Router + Zustand。
- 后端：Express 4 + TypeScript，提供测试题、结果报告、知识内容、工具模板、社区动态、排行榜和分享链路接口。
- 数据层：开发阶段优先使用本地 mock JSON Repository，结构按 SQLite 可迁移方式设计，覆盖用户测试记录、积分、成就、工具收藏和社区帖子。
- 图表能力：使用纯 CSS 或轻量 SVG 方案模拟小程序雷达图与仪表盘展示。
- 预览方式：浏览器中以移动端容器壳展示，保证视觉上接近微信小程序。

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页总览，显示今日摸鱼指数、快捷入口和推荐内容 |
| /tests | 测试入口页，展示热门测试与分类 |
| /tests/:testId | 测试答题页，逐题展示测试内容 |
| /results/fish/:resultId | 摸鱼指数结果页 |
| /results/risk/:resultId | 打工风险结果页 |
| /results/:resultId/detail | 结果详情页 |
| /badges/:badgeId | 工作勋章页 |
| /knowledge | 职场知识与技巧聚合内容页 |
| /tools | 工具模板与打卡页 |
| /community | 社区广场页 |
| /profile | 个人中心页 |

## 4. API 定义
### 4.1 类型定义
```ts
export type TestCategory = "fish" | "risk" | "salary" | "coworker";

export interface TestCard {
  id: string;
  title: string;
  subtitle: string;
  participants: number;
  imageKey: string;
  category: TestCategory;
}

export interface QuestionOption {
  id: string;
  text: string;
  score: number;
  mood: "positive" | "neutral" | "warning";
}

export interface TestQuestion {
  id: string;
  testId: string;
  order: number;
  prompt: string;
  imageKey: string;
  options: QuestionOption[];
}

export interface ResultRadarMetric {
  label: string;
  value: number;
}

export interface TestResult {
  id: string;
  userId: string;
  testId: string;
  score: number;
  level: string;
  title: string;
  summary: string;
  radar: ResultRadarMetric[];
  tags: string[];
  shareTitle: string;
  shareSubtitle: string;
  createdAt: string;
}

export interface Badge {
  id: string;
  title: string;
  score: number;
  description: string;
  perks: string[];
  skills: string[];
  rewardPoints: number;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  favorites: number;
  topic: string;
  createdAt: string;
}

export interface GuideArticle {
  id: string;
  category: "contract" | "rights" | "skills" | "growth";
  title: string;
  summary: string;
  readMinutes: number;
}

export interface ToolTemplate {
  id: string;
  type: "checklist" | "review" | "study-plan";
  title: string;
  description: string;
  canExport: boolean;
  canCollect: boolean;
}

export interface UserAchievement {
  id: string;
  userId: string;
  points: number;
  badgeIds: string[];
  streakDays: number;
  rankLabel: string;
}
```

### 4.2 接口清单
| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/home | 获取首页卡片、推荐模块、快捷入口 |
| GET | /api/tests | 获取测试卡片列表 |
| GET | /api/tests/:testId/questions | 获取指定测试题目 |
| POST | /api/tests/:testId/submit | 提交答案并生成结果 |
| GET | /api/results/:resultId | 获取结果总览 |
| GET | /api/results/:resultId/detail | 获取结果详情 |
| GET | /api/badges/:badgeId | 获取勋章详情 |
| GET | /api/knowledge/articles | 获取知识库内容 |
| GET | /api/tools/templates | 获取工具模板列表 |
| POST | /api/tools/check-in | 提交学习或任务打卡 |
| GET | /api/rankings/weekly | 获取本周排行榜 |
| GET | /api/community/posts | 获取社区动态列表 |
| POST | /api/community/posts | 发表动态 |
| POST | /api/share/track | 记录分享来源与回流 |

### 4.3 示例请求与响应
```ts
// POST /api/tests/:testId/submit
export interface SubmitTestRequest {
  answers: Array<{
    questionId: string;
    optionId: string;
  }>;
  sourceShareId?: string;
}

export interface SubmitTestResponse {
  resultId: string;
  nextSuggestedTestId?: string;
}
```

## 5. 服务端架构图
```mermaid
flowchart TD
    A["Route"] --> B["Controller"]
    B --> C["Service"]
    C --> D["Repository"]
    C --> E["Result Calculator"]
    C --> F["Share Tracker"]
    D --> G["Mock JSON / SQLite"]
```

## 6. 数据模型
### 6.1 数据模型定义
```mermaid
erDiagram
    USER ||--o{ TEST_RESULT : "creates"
    TEST ||--o{ TEST_QUESTION : "contains"
    TEST_RESULT ||--o{ RESULT_DETAIL : "expands"
    USER ||--o{ USER_BADGE : "owns"
    USER ||--o{ COMMUNITY_POST : "publishes"
    USER ||--o{ USER_ACHIEVEMENT : "accumulates"
    USER ||--o{ USER_TOOL_RECORD : "checks"
    GUIDE_ARTICLE ||--o{ TOOL_TEMPLATE : "supports"
    SHARE_EVENT }o--|| USER : "fromUser"
    SHARE_EVENT }o--|| TEST : "linkedTest"

    USER {
        string id
        string nickname
        string avatar
        string openId
    }

    TEST {
        string id
        string title
        string category
        int participants
    }

    TEST_QUESTION {
        string id
        string testId
        int questionOrder
        string prompt
    }

    TEST_RESULT {
        string id
        string userId
        string testId
        int score
        string level
        string title
        string createdAt
    }

    RESULT_DETAIL {
        string id
        string resultId
        string sectionTitle
        string sectionBody
    }

    USER_BADGE {
        string id
        string userId
        string badgeId
        string unlockedAt
    }

    COMMUNITY_POST {
        string id
        string userId
        string content
        string image
        string topic
    }

    GUIDE_ARTICLE {
        string id
        string category
        string title
        string summary
    }

    TOOL_TEMPLATE {
        string id
        string type
        string title
        string description
    }

    USER_ACHIEVEMENT {
        string id
        string userId
        int points
        int streakDays
        string rankLabel
    }

    USER_TOOL_RECORD {
        string id
        string userId
        string templateId
        string status
    }

    SHARE_EVENT {
        string id
        string fromUserId
        string testId
        string channel
        string createdAt
    }
```

### 6.2 数据定义语言
```sql
CREATE TABLE user (
  id TEXT PRIMARY KEY,
  nickname TEXT NOT NULL,
  avatar TEXT NOT NULL,
  open_id TEXT NOT NULL UNIQUE
);

CREATE TABLE test (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  participants INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE test_question (
  id TEXT PRIMARY KEY,
  test_id TEXT NOT NULL,
  question_order INTEGER NOT NULL,
  prompt TEXT NOT NULL,
  image_key TEXT NOT NULL,
  FOREIGN KEY (test_id) REFERENCES test(id)
);

CREATE TABLE test_result (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  test_id TEXT NOT NULL,
  score INTEGER NOT NULL,
  level TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES user(id),
  FOREIGN KEY (test_id) REFERENCES test(id)
);

CREATE TABLE result_detail (
  id TEXT PRIMARY KEY,
  result_id TEXT NOT NULL,
  section_title TEXT NOT NULL,
  section_body TEXT NOT NULL,
  FOREIGN KEY (result_id) REFERENCES test_result(id)
);

CREATE TABLE user_badge (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  badge_id TEXT NOT NULL,
  unlocked_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES user(id)
);

CREATE TABLE community_post (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  content TEXT NOT NULL,
  image TEXT,
  topic TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES user(id)
);

CREATE TABLE guide_article (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  read_minutes INTEGER NOT NULL DEFAULT 3
);

CREATE TABLE tool_template (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  can_export INTEGER NOT NULL DEFAULT 1,
  can_collect INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE user_achievement (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 0,
  streak_days INTEGER NOT NULL DEFAULT 0,
  rank_label TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES user(id)
);

CREATE TABLE user_tool_record (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  template_id TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES user(id),
  FOREIGN KEY (template_id) REFERENCES tool_template(id)
);

CREATE TABLE share_event (
  id TEXT PRIMARY KEY,
  from_user_id TEXT NOT NULL,
  test_id TEXT NOT NULL,
  channel TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (from_user_id) REFERENCES user(id),
  FOREIGN KEY (test_id) REFERENCES test(id)
);

CREATE INDEX idx_test_question_test_id ON test_question(test_id);
CREATE INDEX idx_test_result_user_id ON test_result(user_id);
CREATE INDEX idx_community_post_user_id ON community_post(user_id);
CREATE INDEX idx_share_event_from_user_id ON share_event(from_user_id);
CREATE INDEX idx_user_achievement_user_id ON user_achievement(user_id);
CREATE INDEX idx_user_tool_record_user_id ON user_tool_record(user_id);
```

## 7. 实施拆分
- 第一阶段：搭建移动端壳层、底部导航、首页、测试列表和答题流程。
- 第二阶段：实现结果页、详情页、勋章页与图表组件，确保和参考图视觉一致。
- 第三阶段：接入社区广场、个人中心、分享跟踪接口与 mock 数据管理。
- 第四阶段：补充测试、浏览器验收、样式打磨和适配优化。
