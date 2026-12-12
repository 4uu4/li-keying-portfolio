export const projects = [
 {id:'01',title:'SINAVE RC Master',cn:'专业无人机遥控器设置系统',short:'RC Master',subtitle:'让复杂的无人机设备设置变得更清楚、更容易操作。',pain:'工程师提出的功能需求比较零散，设备设置也不够直观。',mechanism:'重新整理设置功能，明确通道配置、摇杆校准和设备连接状态。',prototype:'根据需求制作低保真原型，并通过多轮修改完善操作流程。',tags:['需求分析','功能规划','交互逻辑'],category:'B2B PRODUCT / HARDWARE UX',description:'澄清无人机遥控器的设置任务、通道配置与设备状态。',tone:'blue'},
 {id:'02',title:'AI Shopping Decision Assistant',cn:'AI 个性化购物决策助手',short:'AI 购物决策',subtitle:'帮助用户从大量商品评价中找到真正适合自己的信息。',pain:'商品评价数量多，但用户很难判断哪些评价对自己有参考价值。',mechanism:'收集用户的个人偏好和使用需求，再筛选相关商品评价。',prototype:'使用 100 条模拟评论搭建原型，验证评价筛选和匹配流程。示例商品：Semir 背包，76.96 元。数据为模拟评论。',tags:['用户需求','AI 应用','原型设计'],category:'AI PRODUCT / DECISION SUPPORT',description:'让评论信息与个人情境建立联系，辅助购物判断。',tone:'peach'},
 {id:'03',title:'SINAVE Website',cn:'企业官网设计与开发',short:'SINAVE 官网',subtitle:'重新整理企业信息，让访客更容易了解产品与业务。',pain:'企业产品和业务信息需要更清晰的分类与展示。',mechanism:'重新规划网站导航、页面层级和各页面的信息内容。',prototype:'使用 Codex 辅助开发，将设计方案实现为可运行的网站。',tags:['信息架构','网页设计','AI 辅助开发'],category:'WEB EXPERIENCE / AI CODING',description:'以清晰的信息架构组织企业产品与品牌内容。',tone:'ink'},
 {id:'04',title:'Yinlin Eco Farm',cn:'生态农场游乐体验规划',short:'银林生态农场',subtitle:'结合农场环境和游玩需求，规划游乐设施与活动空间。',pain:'农场游乐项目需要考虑场地条件和游客的使用需求。',mechanism:'根据农场场景，规划游乐设施的类型与空间布局。',prototype:'通过空间规划和方案展示，呈现整体设施设计构想。',tags:['场景分析','空间规划','方案设计'],category:'SPATIAL EXPERIENCE / SERVICE DESIGN',description:'结合农场环境与游玩需求组织设施和活动空间。',tone:'green'},
 {id:'05',title:"DON'T CLICK IT",cn:'游戏化自我管理交互系统',short:'别点了',subtitle:'用游戏任务和互动反馈，帮助用户把自我管理变成实际行动。',pain:'用户有改变习惯的想法，却容易缺少持续行动的动力。',mechanism:'将自我管理拆成多个回合任务，通过角色对抗和任务反馈推动参与。',prototype:'结合移动网页、3D 动画和 ESP32，制作软硬件联动原型。',tags:['游戏化设计','交互流程','软硬件协作'],category:'GAMIFICATION / INTERACTION',description:'把行为目标转化为一段可参与的任务体验。',tone:'red'},
 {id:'07',title:'一隅',cn:'共享居住环境独处空间探索',short:'一隅',subtitle:'帮助学生在共享居住环境中找到适合自己的独处空间。',pain:'与他人共同居住时，学生很难找到安静且私密的空间。',mechanism:'围绕学生的独处需求，探索空间查找和筛选方式。',prototype:'通过用户场景分析和交互方案，展示空间查找过程。',tags:['用户研究','需求分析','体验设计'],category:'USER RESEARCH / EXPERIENCE DESIGN',description:'围绕共享居住中的独处需求探索个人空间体验。',tone:'yiyu'},
 {id:'08',title:'Family Projection System',cn:'家庭投影多人协作系统',short:'家庭投影',subtitle:'让家庭成员在投影场景中更方便地一起参与和互动。',pain:'家庭投影场景中，需要考虑不同成员一起使用的需求。',mechanism:'围绕家庭多人使用场景，探索不同成员之间的互动方式。',prototype:'通过交互方案展示多人参与和协作的使用过程。',tags:['场景分析','多人交互','智能硬件'],category:'SMART HARDWARE / MULTI-USER UX',description:'探索家庭投影场景下的多人参与和协作体验。',tone:'violet'},
 {id:'09',title:'Hubba Bubble',cn:'公共空间互动座椅设计',short:'Hubba Bubble',subtitle:'从人的使用习惯出发，探索更适合公共空间的座椅设计。',pain:'公共座椅需要考虑不同人群的使用方式和空间环境。',mechanism:'根据使用场景和行为特点，调整座椅的功能与造型。',prototype:'通过产品建模和场景展示，呈现最终设计方案。',tags:['用户行为','产品设计','空间体验'],category:'INDUSTRIAL DESIGN / PUBLIC SPACE',description:'从公共空间行为出发，探索座椅形态与场景体验。',tone:'sand'},
 {id:'10',title:'JobLens AI',cn:'AI 求职匹配概念探索',short:'JobLens AI',subtitle:'探索如何利用 AI 帮助求职者找到更匹配的岗位。',pain:'岗位名称不一定能反映实际工作内容，筛选岗位比较费时。',mechanism:'从岗位职责和个人能力入手，探索岗位匹配与筛选方式。',prototype:'通过产品概念和交互流程，展示 AI 求职匹配的使用思路。',tags:['需求分析','AI 产品','产品规划'],category:'AI EXPERIMENT / PRODUCT CONCEPT',description:'探索岗位职责解析、能力匹配与求职决策辅助。',tone:'cyan'}
];

const projectAssets = {
  '01': ['rc-master.png', 'rc-master.png', 'rc-master-detail.png'],
  '02': ['ai-shopping.png', 'ai-shopping.png', ''],
  '03': ['sinave-website.png', 'sinave-website.png', 'sinave-website-detail.png'],
  '04': ['yinlin-farm.png', 'yinlin-farm.png', 'yinlin-farm-detail.png'],
  '05': ['dont-click.png', 'dont-click.png', 'dont-click-detail.png'],
  '07': ['yiyu.png', 'yiyu.png', 'yiyu-detail.png']
};
for (let index = projects.length - 1; index >= 0; index--) {
  if (!projectAssets[projects[index].id]) projects.splice(index, 1);
}
for (const project of projects) {
  const assets = projectAssets[project.id];
  project.imageUrl = `./assets/projects/${assets[0]}`;
  project.sliceImageUrl = `./assets/projects/${assets[1]}`;
  project.detailImageUrl = assets[2] ? `./assets/projects/${assets[2]}` : '';
}
for (let index = 0; index < projects.length; index++) projects[index].id = String(index + 1).padStart(2, '0');

