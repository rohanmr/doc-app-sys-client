import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { PencilIcon, Trash2, User } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { DeleteModel } from "@/components/delete-model";
import { deleteUser, getAllDoctors } from "@/api/userApi";
import { EditUserModel } from "@/components/edit-user-model";

const ITEMS_PER_PAGE = 8;

const UserPage = () => {
  const [loading, setLoading] = useState(false);
  const [doctorList, setDoctorList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const totalData = doctorList.length;
  const totalPages = Math.ceil(totalData / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  const currentData = doctorList.slice(startIndex, endIndex);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const res = await getAllDoctors();
      setDoctorList(res.data.doctors);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch Doctors", error);
      setLoading(false);
    }
  };

  const handelDeleteSuccess = (deletedId) => {
    return setDoctorList((prv) => prv.filter((user) => user.id !== deletedId));
  };

  const handelUpdateSuccess = (updatedUser) => {
    return setDoctorList((prev) =>
      prev.map((user) =>
        user.id === updatedUser.id ? { ...user, ...updatedUser } : user
      )
    );
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>All Doctor List</CardTitle>
          <CardDescription>Doctors in the Doc Appoint Sys</CardDescription>
        </CardHeader>

        <CardContent className="flex-1 pb-0">
          {loading ? (
            <div className="flex justify-center items-center gap-5">
              {loading && <Spinner className="size-7" />}
            </div>
          ) : (
            <Table className="w-full">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Contact No</TableHead>
                  <TableHead>Address</TableHead>
                  {/* <TableHead>Task Status</TableHead> */}
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {currentData.map((item, i) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium max-w-56 truncate">
                      <span
                        title={item.name}
                        className="flex items-center capitalize gap-2"
                      >
                        <User className="size-5" />
                        {item.fullName}
                      </span>
                    </TableCell>
                    <TableCell className="max-w-60 truncate">
                      <span title={item.email}>{item.email}</span>
                    </TableCell>
                    <TableCell>{item.contactNumber || 123456789}</TableCell>
                    <TableCell
                      title={item.address}
                      className="max-w-60 truncate"
                    >
                      {item.address}
                    </TableCell>

                    <TableCell className={"space-x-2 flex"}>
                      <EditUserModel
                        icon={<PencilIcon />}
                        description="Make changes in your user here."
                        userId={item.id}
                        title="Edit User"
                        fullname={item.fullName}
                        email={item.email}
                        contactNumber={item.contactNumber}
                        address={item.address}
                        onSuccess={handelUpdateSuccess}
                      />
                      <DeleteModel
                        title="Delete Doctor"
                        description="Do you want to delete your doctor"
                        icon={<Trash2 />}
                        actionId={item.id}
                        onDelete={deleteUser}
                        onSuccess={handelDeleteSuccess}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          <div className="flex items-center justify-between px-2 pt-1">
            <p className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </p>

            <div className="space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="cursor-pointer"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
              >
                Previous
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="cursor-pointer"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default UserPage;
