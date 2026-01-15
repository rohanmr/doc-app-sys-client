import api from "@/api/apiAgent";


const sleep = () => {
    return new Promise((resolve) => {
        setTimeout(resolve, 1000);
    });
};


export const applyDoctor = async (data) => {
    await sleep()
    return api.post("/doc/apply", data)
}

export const getDoctorApp = async () => {
    await sleep()
    return api.get("/doc/getDocApp")
}

export const docStatus = async (id, data) => {
    await sleep()
    return api.put(`/doc/docStatus/${id}`, data)
}

export const deleteDocApp = async (id) => {
    await sleep()
    return api.delete(`doc/delete/${id}`)
}