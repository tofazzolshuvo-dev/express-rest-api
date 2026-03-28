const expres = require('express');
const router = expres.Router();
const { createTask, showAllTask, updateTask, deleteTask, showIscompleted } = require('../controllers/taskController')

router.post('/', createTask);
router.get('/', showAllTask);
router.get('/completed', showIscompleted);
router.delete('/:id', deleteTask);
router.patch('/:id/completed', updateTask);

module.exports = router;