import api from "@/api/apiAgent";


const sleep = () => {
    return new Promise((resolve) => {
        setTimeout(resolve, 1000);
    });
};

// Create Appoint
export const createAppoint = async (data) => {
    await sleep()
    return api.post("/appoint/createAppoint", data)
}

//Get all Appoint
export const getAppointsByUser = async () => {
    await sleep()
    return api.get("/appoint/getAppointsByUser")
}

//Show Appointment to Doctor
export const showAppointOfDoctor = async () => {
    await sleep()
    return api.get("/appoint/showAppointsOfDoctor")
}

//Delete Appoint
export const deleteAppoint = async (id) => {
    await sleep()
    return api.delete(`/appoint/deleteAppoint/${id}`)
}


export const statusUpdate = async (appointId, data) => {
    await sleep()
    return api.patch(`appoint/statusUpdateByDoctor/${appointId}`, data)
}



//Update Task
export const updateTask = async (taskId, data) => {
    await sleep()
    return api.put(`tasks/updateTask/${taskId}`, data)
}



export const assignTask = async (data) => {
    return api.post("/assign/assignTask", data);
};

export const getAllAssignTask = async () => {
    await sleep()
    return api.get("/assign/getTaskByUsers")
}

export const deleteAssignedTask = async (id) => {
    await sleep()
    return api.delete(`/assign/deleteAssignTask/${id}`)

}

export const getTaskByUser = async (userID) => {
    await sleep()
    return api.get(`/assign/getTaskBySingleUser/${userID}`)
}