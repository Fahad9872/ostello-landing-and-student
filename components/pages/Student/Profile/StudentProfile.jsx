import React, { useEffect, useState } from 'react';
import { IoIosCloseCircleOutline, IoMdCloseCircleOutline } from 'react-icons/io';
import { useDispatch, useSelector } from 'react-redux';
import { authSelector, updatePercentage, uploadingStarted } from '../../../../redux/slices/authSlice';
import addProfileLogo from "../../../../assets/Pages/Merchant/Students/add-logo.png";
import axios from 'axios';
import { ACCESS_TOKEN, host } from '../../../../utils/constant';
import { FileUploader } from '../../../../utils/utils';
import { isEmpty } from 'lodash';
import toast from 'react-hot-toast';


const StudentProfile = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [email, setEmail] = useState('');
    const [dob, setDob] = useState('');
    const [grade, setGrade] = useState('');
    const [gender, setGender] = useState('');
    const [existingImage,setExistingImage] = useState();

    const dispatch = useDispatch();


    const { percentage } = useSelector(authSelector);

    // Thumbnail
    const [uploading, setUploading] = useState(false);
    const [uploadBoxesImage, setUploadBoxesImage] = useState([
        { id: 0 },
    ]);

    const [boxImages, setBoxImages] = useState({});

    const handleFile = (files, boxId) => {
        const newFile = files[0];
        if (newFile && newFile.type.includes("image")) {
            setBoxImages((prevImages) => ({
                ...prevImages,
                [boxId]: newFile,
            }));
        }
    };

    const convertObjectToArray = (obj) => {
        return Object.values(obj);
    };

    const simplifiedFilesArray = convertObjectToArray(boxImages).map(
        (file) => file
    );

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e, boxId) => {
        e.preventDefault();
        e.stopPropagation();
        const files = e.dataTransfer.files;
        handleFile(files, boxId);
    };

    const removeImage = (boxId) => {
        setBoxImages((prevImages) => {
            const newImages = { ...prevImages };
            delete newImages[boxId];
            return newImages;
        });
    };


    const { userData } = useSelector(authSelector);

    useEffect(() => {
  
        if (userData) {
            setName(userData?.name);
            setDescription(userData?.description || '');
            setEmail(userData?.email || '');
            setDob(userData?.dob || '');
            setGrade(userData?.grade || '');
            setGender(userData?.gender || '');
            setExistingImage(userData?.avatar);
        }
    }, [userData]);

    const handleUpdate = async () => {

        if (isEmpty(name)) {
            toast.error("Name Cannot be empty");
            return;
        }

        if (isEmpty(email)) {
            toast.error("Email Cannot be empty");
            return;
        }

        let images;

        setUploading(true);
        dispatch(uploadingStarted());

        if (simplifiedFilesArray?.length) {
            images = await FileUploader(simplifiedFilesArray, (percent) =>
                dispatch(updatePercentage(percent))
            );
        }

        const body = {
            "id": userData?.id,
            "name": name,
            "description": description,
            "email": email,
            "dob": dob,
            "grade": grade,
            "gender": gender,
            "avatar": existingImage ? existingImage : images ? images[0] : null,
        };

        console.log("body", body);

        try {
            const config = {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    Authorization: `Bearer ${ACCESS_TOKEN}`,
                },
            };
            const { data } = await axios.patch(`${host}/users/student`,body,config);
            console.log(data);
            toast.success("Data has been updated");
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }

    }



    return (
        <div className=''>

            <div className='mt-5'>
                {/* Profile*/}
                <div className="p-4 border-b border-[#E9EAEB] flex ">
                    <div className='w-1/3'>
                        <h2 className="text-xl font-semibold ">Profile Image</h2>
                        <h2 className="text-base text-[#535862] font-semibold mb-4">This will be displayed on your profile.</h2>
                    </div>
                    {
                        existingImage ? 
                        <>
                        <div className="relative">
                                        <img
                                            src={existingImage?.url}
                                            alt="Preview"
                                            className="w-[100px] h-[100px] object-cover rounded-lg"
                                        />
                                        {/* Only show the icon to remove the image */}
                                        <IoIosCloseCircleOutline
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setExistingImage();
                                            }}
                                            className="absolute top-2 right-2 text-[#EB5757] cursor-pointer text-xl"
                                        />
                                    </div>
                              
                        </>
                        
                   : 
                  
                    <div className="grid w-1/3">
                        {uploadBoxesImage.map((box) => (
                            <label
                                key={box.id}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleDrop(e, box.id)}
                                htmlFor={`dropzone-file-${box.id}`}
                                className="border-2 border-dashed border-[#D1D1D1] rounded-lg p-4 text-center relative cursor-pointer hover:border-[#7D23E0]"
                            >
                                {boxImages[box.id] ? (
                                    <div className="relative w-full">
                                        <img
                                            src={URL.createObjectURL(boxImages[box.id])}
                                            alt="Preview"
                                            className="w-[100px] h-[100px] object-cover rounded-lg"
                                        />
                                        {/* Only show the icon to remove the image */}
                                        <IoIosCloseCircleOutline
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                removeImage(box.id);
                                            }}
                                            className="absolute top-2 right-2 text-[#EB5757] cursor-pointer text-xl"
                                        />
                                    </div>
                                ) : (
                                    <div className="relative h-[100px]">
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                            <img
                                                className="w-[40px] mx-auto"
                                                src={addProfileLogo.src}
                                                alt=""
                                            />
                                            <p className="text-gray-500 text-[10px]">
                                                Drag & Drop the file/ Upload
                                            </p>
                                        </div>
                                        {/* Show remove button for the box if there's no image and boxes are more than two */}
                                        {uploadBoxesImage.length > 2 && (
                                            <IoMdCloseCircleOutline
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    removeUploadBox(box.id);
                                                }}
                                                className="absolute top-2 right-2 text-[#EB5757] cursor-pointer text-xl"
                                            />
                                        )}
                                    </div>
                                )}
                                <input
                                    type="file"
                                    id={`dropzone-file-${box.id}`}
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleFile(e.target.files, box.id)}
                                />
                            </label>
                        ))}

                    </div>
                    }
                </div>



                <div className="p-4 border-b border-[#E9EAEB] flex  items-center ">
                    <div className='w-1/3'>
                        <label className="font-medium text-lg " htmlFor="name">Name</label>
                    </div>
                    <input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        type="text"
                        placeholder="Enter your name"
                        className="p-2 border border-[#D5D7DA] rounded-md ml-2 w-1/3 font-medium text-lg"
                    />

                </div>


                <div className="p-4 border-b border-[#E9EAEB] flex items-center">
                    <div className='w-1/3'>
                        <label className="font-medium text-lg w-1/3" htmlFor="email">Email</label>
                    </div>
                    <input
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder="example@domain.com"
                        className="p-2 border border-[#D5D7DA] rounded-md ml-2 w-1/3 font-medium text-lg"
                    />
                </div>

                <div className="p-4 border-b border-[#E9EAEB] flex">
                    <div className='w-1/3'>
                        <label className="font-medium text-lg w-1/3" >Description</label>
                    </div>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        type="text"
                        placeholder="Description"
                        className="p-2 border border-[#D5D7DA] rounded-md ml-2 w-1/3 font-medium text-lg"
                    />
                </div>


                <div className="p-4 border-b border-[#E9EAEB] flex items-center">
                    <div className='w-1/3'>
                        <label className="font-medium text-lg w-1/3" htmlFor="dob">Date of Birth</label>
                    </div>
                    <input
                        id="dob"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        type="date"
                        className="p-2 border border-[#D5D7DA] rounded-md ml-2 w-1/3 font-medium text-lg"
                    />
                </div>

                <div className="p-4 border-b border-[#E9EAEB] flex items-center">
                    <div className="w-1/3">
                        <label className="font-medium text-lg" htmlFor="grade">Grade</label>
                    </div>
                    <select
                        id="grade"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="p-2 border border-[#D5D7DA] rounded-md ml-2 w-1/3 font-medium text-lg"
                    >
                        <option value="">Select Grade</option>
                        <option value="Class 5">Class 5</option>
                        <option value="Class 6">Class 6</option>
                        <option value="Class 7">Class 7</option>
                        <option value="Class 8">Class 8</option>
                        <option value="Class 9">Class 9</option>
                        <option value="Class 10">Class 10</option>
                        <option value="Class 11">Class 11</option>
                        <option value="Class 12">Class 12</option>
                        <option value="Droppers">Droppers</option>
                    </select>
                </div>

                <div className="p-4 border-b border-[#E9EAEB] flex items-center">
                    <div className="w-1/3">
                        <label className="font-medium text-lg" htmlFor="grade">Gender</label>
                    </div>
                    <select
                        id="gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="p-2 border border-[#D5D7DA] rounded-md ml-2 w-1/3 font-medium text-lg"
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Others">Others</option>
                    </select>
                </div>


            </div>
            <button className=' text-lg font-medium px-8 py-2 mt-5 bg-[#7D23E0] text-white rounded-md'
                onClick={() => { handleUpdate() }}>
                Save
            </button>
        </div>
    );
};

export default StudentProfile;
