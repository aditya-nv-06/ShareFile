import { upload as multerUpload } from "../utils/multerCon.js"; 


 const uploadMiddle = multerUpload.single('file');  
 const uploadMultiple = multerUpload.array('files', 5);  
 const uploadProfile = multerUpload.single('profilePic'); 


export{
    uploadMiddle,
    uploadMultiple,
    uploadProfile
}