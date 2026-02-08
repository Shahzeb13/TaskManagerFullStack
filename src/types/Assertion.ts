
interface taskType {
    _id: string,
      name: string,
      completed: boolean
  }

export function assertIsTask(obj : unknown):  asserts obj is taskType{

//     if(obj === null  && obj || obj === undefined && obj || typeof obj !== "object" && obj || "_id" in obj && "name" in obj && "completed" in obj && typeof obj._id ==="string"
//         && typeof obj.name === "string" && typeof obj.completed === "boolean"
//     ){


//     }
// 

// || loves truthy value and return the first truthy value and last if all the values are falsy
    if(obj === null || obj === undefined){
       
        throw new Error("Obj is either Undefined  or null");
    }

    // after the above check , form here on obj cannot be undefined?null

    if(typeof obj !== "object"){
        throw new Error("Obj is not an Object")
    }

    // from now on, obj is object type excluding every primitive type strin , number , null , undefined
    

    if(
        !("_id" in obj)
        && !("name" in obj)
        && !("boolean" in obj)
        && (typeof (obj as any)._id !== "string")
        &&(typeof (obj as any).name !== "string")
        &&(typeof (obj as any).completed !== "boolean")

    )
{
    throw new Error("obj is not valid taskType")
}

}
