import React, { useContext, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Mail, MapPin, Phone, PencilIcon } from "lucide-react";
import { userContext } from "@/context/userProvider";
import { EditUserModel } from "@/components/edit-user-model";
import { Input } from "@/components/ui/input";
import { updateProfile } from "@/api/userApi";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "react-toastify";

export default function ProfilePage() {
  const { user, setUser } = useContext(userContext);
  const [loading, setLoading] = useState(false);
  console.log(user);

  const handleUserUpdate = (updatedUser) => {
    setUser((prev) => ({
      ...prev,
      ...updatedUser,
    }));
  };

  const inputRef = useRef();

  const handelUploadClick = () => {
    inputRef.current?.click();
  };

  const handelChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);
      const res = await updateProfile(formData);
      if (res.data?.msg) {
        toast.success(res.data?.msg);

        const imgPath = URL.createObjectURL(file);

        setUser((prev) => ({
          ...prev,
          imagePath: imgPath,
        }));
      } else {
        toast.error(res.data?.msg);
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  };

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          <div className="relative">
            <Avatar className="h-24 w-24">
              {user?.imagePath ? (
                <AvatarImage src={user?.imagePath} alt="Profile" />
              ) : (
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="User image"
                />
              )}
              <AvatarFallback className="text-2xl">
                {user?.fullName[0]}
              </AvatarFallback>
            </Avatar>
            <Button
              size="icon"
              variant="outline"
              onClick={handelUploadClick}
              className="absolute cursor-pointer -right-2 -bottom-2 h-8 w-8 rounded-full"
            >
              {loading ? <Spinner /> : <Camera />}
            </Button>
            <Input
              type="file"
              accept="image/*"
              ref={inputRef}
              onChange={handelChange}
              className="hidden"
            />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex flex-col gap-2 md:flex-row md:items-center">
              <h1 className="text-2xl font-bold capitalize">
                {user?.fullName || "John Doe"}
              </h1>
              <Badge variant="secondary">{user?.role}</Badge>
            </div>
            <p className="text-muted-foreground gap-1 items-center flex">
              <Phone className="size-4" />
              {user?.contactNumber}
            </p>
            <div className="text-muted-foreground flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Mail className="size-4" />
                {user?.email}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="size-4" />
                {user?.address}
              </div>
              {/* <div className="flex items-center gap-1">
                <Calendar className="size-4" />
                Joined March 2023
              </div> */}
            </div>
          </div>

          <EditUserModel
            icon={<PencilIcon />}
            buttonName="Edit Profile"
            fullname={user?.fullName}
            email={user?.email}
            contactNumber={user?.contactNumber}
            address={user?.address}
            userId={user?.id}
            onSuccess={handleUserUpdate}
            title="Edit Your Profile"
          />
        </div>
      </CardContent>
    </Card>
  );
}
