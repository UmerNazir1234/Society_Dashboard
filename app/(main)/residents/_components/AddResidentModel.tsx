'use client';

import React, { useState } from 'react';
import axios from 'axios';
import { X, User, Mail, IdCard, Lock, Phone, MapPin, HomeIcon, Building, MapPinCheck } from 'lucide-react';
import FormInput from './FormInput';
import FileUpload from './FileUpload';

interface AddResidentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const AddResidentModal: React.FC<AddResidentModalProps> = ({ isOpen, onClose }) => {

    const [formData, setFormData] = useState<any>({
        FirstName: '',
        LastName: '',
        Email: '',
        CNIC: '',
        Password: '',
        PrimaryNo: '',
        SecondaryNo: '',
        EmergencyContact: '',
        ResidentType: '',
        Address: {
            IsDefault: true,
            HouseNo: '',
            Line: '',
            Street: '',
            Block: '',
            City: '',
            State: '',
            ZipCode: '',
            Country: '',
            Longitude: '',
            Latitude: ''
        }
    });

    const handleChange = (e: any) => {
        const { name, value } = e.target;

        if (name.startsWith('Address.')) {
            const key = name.split('.')[1];
            setFormData((prev: any) => ({
                ...prev,
                Address: {
                    ...prev.Address,
                    [key]: value
                }
            }));
        } else {
            setFormData((prev: any) => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleSubmit = async () => {
        try {
            const res = await axios.post(
                'https://api-sms.rfdevelopers.com/api/Residents',
                formData
            );

            console.log(res.data);
            alert('Resident Added Successfully ✅');
            onClose();

        } catch (error: any) {
            console.error(error);
            alert('Error adding resident ❌');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <div onClick={onClose} className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" />

            <div className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

                {/* HEADER */}
                <div className="p-8 border-b flex justify-between">
                    <h3 className="text-xl font-bold">Add Resident</h3>
                    <button onClick={onClose}><X /></button>
                </div>

                {/* FORM */}
                <div className="p-8 overflow-y-auto space-y-10">

                    {/* BASIC */}
                    <div className="grid grid-cols-2 gap-4">
                        <input name="FirstName" onChange={handleChange} placeholder="First Name" />
                        <input name="LastName" onChange={handleChange} placeholder="Last Name" />
                        <input name="Email" onChange={handleChange} placeholder="Email" />
                        <input name="CNIC" onChange={handleChange} placeholder="CNIC" />
                        <input name="Password" onChange={handleChange} placeholder="Password" type="password" />
                        <input name="PrimaryNo" onChange={handleChange} placeholder="Primary No" />
                        <input name="SecondaryNo" onChange={handleChange} placeholder="Secondary No" />
                        <input name="EmergencyContact" onChange={handleChange} placeholder="Emergency Contact" />
                    </div>

                    {/* ADDRESS */}
                    <div className="grid grid-cols-2 gap-4">
                        <input name="ResidentType" onChange={handleChange} placeholder="Resident Type" />

                        <input name="Address.HouseNo" onChange={handleChange} placeholder="House No" />
                        <input name="Address.Line" onChange={handleChange} placeholder="Line" />
                        <input name="Address.Street" onChange={handleChange} placeholder="Street" />
                        <input name="Address.Block" onChange={handleChange} placeholder="Block" />
                        <input name="Address.City" onChange={handleChange} placeholder="City" />
                        <input name="Address.State" onChange={handleChange} placeholder="State" />
                        <input name="Address.ZipCode" onChange={handleChange} placeholder="Zip Code" />
                        <input name="Address.Country" onChange={handleChange} placeholder="Country" />
                        <input name="Address.Longitude" onChange={handleChange} placeholder="Longitude" />
                        <input name="Address.Latitude" onChange={handleChange} placeholder="Latitude" />
                    </div>

                    <FileUpload label="Registry / Rental Agreement" />
                </div>

                {/* BUTTON */}
                <div className="p-6 border-t flex justify-end">
                    <button
                        onClick={handleSubmit}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-xl"
                    >
                        ADD RESIDENT
                    </button>
                </div>

            </div>
        </div>
    );
};

export default AddResidentModal;