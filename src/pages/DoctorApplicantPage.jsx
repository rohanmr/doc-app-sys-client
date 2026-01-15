import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { PencilIcon, Trash2, Stethoscope } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { DeleteModel } from "@/components/delete-model";

import { deleteDocApp, docStatus, getDoctorApp } from "@/api/doctorApi";
import { StatusUpadteModel } from "@/components/status-update-model";

const ITEMS_PER_PAGE = 8;

const DoctorApplicantPage = () => {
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
      const res = await getDoctorApp();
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

  const statusOption = ["Accepted", "Reject"];

  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>All Applicant List</CardTitle>
          <CardDescription>Applicants in the Doc Appoint Sys</CardDescription>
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
                  <TableHead>Specialist</TableHead>
                  <TableHead>Fees</TableHead>
                  <TableHead>Status</TableHead>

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
                        <Stethoscope className="size-5" />
                        {item.Specialist}
                      </span>
                    </TableCell>
                    <TableCell className="max-w-60 truncate">
                      <span>Rs {item.fees}</span>
                    </TableCell>
                    <TableCell>
                      {item.status === "Pending" ? (
                        <Badge
                          variant="secondary"
                          className="bg-gray-500 text-white dark:bg-gray-300"
                        >
                          {item.status}
                        </Badge>
                      ) : item.status === "Accepted" ? (
                        <Badge
                          variant="secondary"
                          className="bg-green-500 text-white dark:bg-green-600"
                        >
                          {item.status}
                        </Badge>
                      ) : (
                        <Badge
                          variant="secondary"
                          className="bg-red-500 text-white dark:bg-red-600"
                        >
                          {item.status}
                        </Badge>
                      )}
                    </TableCell>

                    <TableCell className={"space-x-2 flex"}>
                      <StatusUpadteModel
                        appointId={item.id}
                        title="Update Status"
                        options={statusOption}
                        statusUpdate={docStatus}
                        icon={<PencilIcon />}
                        onSuccess={handelUpdateSuccess}
                      />
                      <DeleteModel
                        title="Delete Doctor"
                        description="Do you want to delete your doctor"
                        icon={<Trash2 />}
                        actionId={item.id}
                        onDelete={deleteDocApp}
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

export default DoctorApplicantPage;
