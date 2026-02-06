import { Request, Response } from 'express';
import TaskModal from '../modals/TaskModal';



export const createTask = async (req: Request, res: Response) => {

    console.log("createTask route hit");
    console.log(req.body);
    try {
        const { name, completed }: { name: string, completed: boolean } = req.body.task;

        //runtime validaiton and compile time validation
        //compiletime = my code , and runtime = outside data, from frontend or any other api
        if (!name || completed == undefined) {
            return res.status(400).json({ success: false, message: "Required Fields are misisng" });

        }

        if (typeof name != "string" || typeof completed !== "boolean") {
            return res.status(400).json({ success: false, message: "Inavlid Types" });

        }





        const task = await TaskModal.create({
            name: name, completed: completed
        }
        )


        if (!task) {
            res.status(500).json({ success: false, message: "Could not Save task in Database" });
        }


        return res.status(201).json({ success: true, message: "Task created/Saved Successfully", task });
    }
    catch (err: any) {
        console.error("Error creating task",
            err.message,
            err.stack
        );
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}





export const deleteTask = async (req: Request, res: Response) => {

    console.log("deleteTask route hit");
    // console.log(req.body);
    try {

        const params: unknown = req.params;
        // const {id} = params as {id: string};

        const {id}: {id: string} = req.params as {id: string};
        // if (typeof params === "object" && params != null && "id" in params) {
        //     const { id } = req.params as {id: string};
        //     return id;
        // }
        console.log("id" , id)

        //runtime validaiton and compile time validation
        //compiletime = my code , and runtime = outside data, from frontend or any other api
        if (!id) {
            return res.status(400).json({ success: false, message: "Required Fields are misisng" });

        }

        if (typeof id !== "string") {
            return res.status(400).json({ success: false, message: "Inavlid Types" });

        }





        const task = TaskModal.findOneAndDelete({//fiter object
            _id: id.toString()
        }, { //options objects
            projection: { name: 1 }
        }
        );

        // const filteredObject = task.getFilter();
        // console.log(filteredObject)

        await task.exec();

        if (!task) {
            res.status(500).json({ success: false, message: "Could not delete task in Database" });
        }


        const tasks = TaskModal.find({});
        await tasks.exec();

        return res.status(201).json({ success: true, message: "Task Deleted Successfully", tasks });
    }
    catch (err: any) {
        console.error("Error Deleting task",
            err.message,
            err.stack
        );
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}








export const getTasks = async (req: Request, res: Response) => {

    console.log("getTask route hit");
    console.log(req.body);
    try {


        const tasks = await TaskModal.find({});
        //find return an array of docs or empty array

        if (!tasks) {
            return res.status(404).json({ success: false, message: "No Task found in MongoDB" });

        }

        console.log("task is retrieved from Databse");
        console.log(tasks);
        return res.status(200).json({ success: true, message: "Retrieval Successfully", tasks });

    }
    catch (err: any) {
        console.error("Error Retrieving tasks",
            err.message,
            err.stack
        );
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}




export const updateTask = async (req: Request, res: Response) => {

    console.log("UpdateTask route hit");
    console.log(req.body);
    try {

        const { id, name, completed }: { id: string, name: string, completed: boolean } = req.body;
        // i have doubt her id id is object id or string

        if (!id || !name || typeof id == "string") {
            return res.status(400).json({ success: false, message: "Required Fields not found" })
        };

        if (typeof id == "string" || typeof name !== 'string' || typeof completed != 'boolean') {
            return res.status(400).json({ success: false, message: "Invaild DataTypes/" });
        };



        const updatedTask = await TaskModal.findOneAndUpdate(// filter object
            {
                _id: id
            },
            { //update object
                name: name,
                completed: completed

            },
            { //options object
                new: true,

            }
        );


        if (!updatedTask) {
            return res.status(500).json({ success: false, message: "Error updating task in MongoDB" });
        };

        return res.status(200).json({ success: false, message: "Task Updated Successfully", updatedTask });
    }
    catch (err: any) {
        console.error("Error Updating task",
            err.message,
            err.stack
        );
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

