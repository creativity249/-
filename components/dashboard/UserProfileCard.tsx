import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNotification } from '@/contexts/NotificationContext';
import { fileToBase64 } from '@/utils/file';

const UserProfileCard: React.FC = () => {
    const { user, updateUser } = useAuth();
    const { showNotification } = useNotification();
    const [newProfilePic, setNewProfilePic] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    if (!user) return null;

    const handlePictureChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setIsUploading(true);
            const file = e.target.files[0];
            try {
                const base64 = await fileToBase64(file);
                setNewProfilePic(base64);
            } catch (error) {
                showNotification('حدث خطأ أثناء رفع الصورة.', 'error');
            } finally {
                setIsUploading(false);
            }
        }
    };

    const handleSavePicture = () => {
        if (newProfilePic) {
            updateUser({ profilePicture: newProfilePic });
            showNotification('تم تحديث الصورة الشخصية بنجاح.');
            setNewProfilePic(null); // Clear preview after saving
        }
    };

    const currentPicture = newProfilePic || user.profilePicture || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2FhYWFhYSIvPjxwYXRoIGQ9Ik01MCAyNUM2Mi4zOSAyNSA3NSA0Mi42MSA3NSA1MEM3NSA1Ny4zOSA2Mi4zOSA3NSAxNSA3NUgzNUMxMi42MSA3NSAyNSA1Ny4zOSAyNSA1MEMyNSAzNy42MSAzNy4zOSAyNSA1MCAyNVoiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjQwIiByPSIxMi41IiBmaWxsPSIjZmZmIi8+PC9zdmc+';

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg mb-12">
            <h2 className="text-3xl font-bold text-[#1a5333] mb-6 flex items-center gap-3">
                <i className="fas fa-user-edit text-[#1e6fa9]"></i>
                ملفي الشخصي
            </h2>
            <div className="flex flex-col sm:flex-row items-center gap-8">
                <div className="relative">
                    <img 
                        src={currentPicture}
                        alt="الصورة الشخصية"
                        className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 shadow-md"
                    />
                    <label htmlFor="profilePictureUpdate" className="absolute -bottom-2 -left-2 w-10 h-10 bg-[#d4af37] text-[#1a5333] rounded-full flex items-center justify-center cursor-pointer shadow-md hover:bg-[#e6c158] transition-colors">
                        {isUploading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-camera"></i>}
                        <input type="file" id="profilePictureUpdate" accept="image/*" onChange={handlePictureChange} className="hidden" disabled={isUploading} />
                    </label>
                </div>
                <div className="flex-1 text-center sm:text-right">
                    <h3 className="text-2xl font-bold text-gray-800">{user.firstName} {user.lastName || ''}</h3>
                    <p className="text-gray-600 text-lg">{user.email}</p>
                    {newProfilePic && (
                        <div className="mt-4">
                            <button onClick={handleSavePicture} className="py-2 px-5 bg-emerald-600 text-white font-semibold rounded-lg shadow-md hover:-translate-y-0.5 transition-transform">
                                <i className="fas fa-save mr-2"></i>
                                حفظ الصورة
                            </button>
                             <button onClick={() => setNewProfilePic(null)} className="py-2 px-5 bg-gray-200 text-gray-700 font-semibold rounded-lg mr-2 hover:bg-gray-300 transition-colors">
                                إلغاء
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserProfileCard;