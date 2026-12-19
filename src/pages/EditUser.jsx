
import { useState } from "react";
import InputForm from "../components/InputForm";

function EditUser({user, handleUpdate}){
    const [editUser,     setEditUser] = useState(user);

    
    return(
        <div>
            EDIT USER
            <InputForm id="editFirstName" label={"First Name"} placeholder={user.firstName} value={editUser.firstName} onChange={(value) => setEditUser({...user, firstName: value})}/>
        </div>
    )
}

export default EditUser;