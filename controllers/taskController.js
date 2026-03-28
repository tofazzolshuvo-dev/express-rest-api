const allTask = [];
const shortid = require('shortid');


const createTask = (req, res) => {
    const { title } = req.body;

    const task = {
        id: shortid.generate(),
        title,
        isCompleted: false
    }

    allTask.push(task);
    console.log({task});

    return res.json({
        message: 'Task Created Successfully',
        task
    })
}



const showAllTask = (req, res) => {
    return res.json({
        tasks: allTask,
    })
}

const updateTask = (req, res) => {
    const { id } = req.params;
    let updated;

    for(let i = 0; i < allTask.length; i++){
        if(allTask[i].id === id){
            allTask[i].isCompleted = true;
            updated = allTask[i];
            break;
        }
    }

    return res.json({
        message: 'Task updated Successfully!',
        updated
    })
}


const deleteTask = (req, res) => {
    const { id } = req.params;

    const index = allTask.findIndex(task => task.id === id);
    if(index !== -1){
        allTask.splice(index, 1);
    }

    return res.json({
        message: 'Task Deleted Successfully'
    })
}


const showIscompleted = (req, res) => {
    let newArr = [];
    for(let i = 0; i < allTask.length; i++){
        if(allTask[i].isCompleted){
            newArr.push(allTask[i]);
        }
    }

    return res.json({
        completed: newArr,
    });
}

module.exports = {
    createTask,
    showAllTask,
    updateTask,
    deleteTask,
    showIscompleted
}