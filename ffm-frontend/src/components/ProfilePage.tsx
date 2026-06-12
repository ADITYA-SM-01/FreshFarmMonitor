
import { 
  User, 
  Mail, 
  Smartphone, 
  Camera, 
  Edit, 
  Save, 
  Upload,
  Check,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Navigation } from "./Navigation";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";  // Modified import line

interface ProfilePageProps {
  userInfo: {
    email: string;
    username: string;
    productId: string;
  };
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

interface ProfileData {
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  farmLocation: string;
  profilePicture: string | null;
}

export const ProfilePage = ({ userInfo, onNavigate, onLogout }: ProfilePageProps) => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    username: userInfo.username,
    email: userInfo.email,
    phone: '',
    firstName: '',
    lastName: '',
    farmLocation: '',
    profilePicture: null
  });
  const [tempProfileData, setTempProfileData] = useState<ProfileData>(profileData);

  useEffect(() => {
    // Update profileData if userInfo changes
    setProfileData(prev => ({
      ...prev,
      username: userInfo.username,
      email: userInfo.email
    }));
  }, [userInfo]);

  const handleEditToggle = () => {
    if (isEditing) {
      setTempProfileData(profileData);
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setProfileData(tempProfileData);
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully",
    });
  };

  const handleInputChange = (field: keyof ProfileData, value: string) => {
    setTempProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleProfilePictureChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setTempProfileData(prev => ({
          ...prev,
          profilePicture: e.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const getInitials = () => {
    return `${profileData.firstName.charAt(0)}${profileData.lastName.charAt(0)}`;
  };

  return (
    <div>
      <Navigation userInfo={userInfo} onNavigate={onNavigate} currentPage="profile" onLogout={onLogout} />
      <div className="container mx-auto px-6 py-8">
        <Card className="max-w-xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-4">
              <Avatar className="w-24 h-24">
                {profileData.profilePicture ? (
                  <AvatarImage src={profileData.profilePicture} />
                ) : (
                  <AvatarFallback>{getInitials()}</AvatarFallback>
                )}
              </Avatar>
              {isEditing && (
                <Input type="file" accept="image/*" onChange={handleProfilePictureChange} />
              )}
              <div className="w-full space-y-4 mt-4">
                <div>
                  <Label>Username</Label>
                  <Input value={tempProfileData.username} disabled className="mt-1" />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={tempProfileData.email} disabled className="mt-1" />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input value={tempProfileData.phone} onChange={e => handleInputChange('phone', e.target.value)} disabled={!isEditing} className="mt-1" />
                </div>
                <div>
                  <Label>First Name</Label>
                  <Input value={tempProfileData.firstName} onChange={e => handleInputChange('firstName', e.target.value)} disabled={!isEditing} className="mt-1" />
                </div>
                <div>
                  <Label>Last Name</Label>
                  <Input value={tempProfileData.lastName} onChange={e => handleInputChange('lastName', e.target.value)} disabled={!isEditing} className="mt-1" />
                </div>
                <div>
                  <Label>Farm Location</Label>
                  <Input value={tempProfileData.farmLocation} onChange={e => handleInputChange('farmLocation', e.target.value)} disabled={!isEditing} className="mt-1" />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <Button onClick={handleEditToggle} variant="outline">
                  {isEditing ? "Cancel" : "Edit"}
                </Button>
                {isEditing && (
                  <Button onClick={handleSave} variant="default">Save</Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

