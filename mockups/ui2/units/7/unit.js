/* Unit 7 in the new lesson UI. Loaded after the lesson's simulations, before the page's own code (app.js).
   The activity host's settings (app.js actHost) for Unit 7's task lists: 7.2 barometer, 7.3 syringe, 7.4 bath and night,
   7.5 launch and 7.6 tube (U2.U7.taskList). A task is .task in .u7tasks, .ok once solved; its title line is .tl, its box
   and unit are in .numrow. A task tab's card (7.1 to 7.6) has two columns: the model (.tasks) and the text with the
   tasks (.ev). Nothing of the activities' own code or text changes. */
window.UI2ACT={tasks:{tasks:'.u7tasks>.task',ok:'ok',head:'.tl',input:'.numrow input',unit:'.numrow .u'},
  cols:{model:'article.case>.tasks',list:'article.case>.ev'}};
