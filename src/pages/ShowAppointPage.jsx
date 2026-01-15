import React, { useContext, useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { PencilIcon, Trash2 } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import {
  deleteAppoint,
  showAppointOfDoctor,
  statusUpdate,
} from "@/api/taskAPI";
import { userContext } from "@/context/userProvider";
import { DeleteModel } from "@/components/delete-model";
import { StatusUpadteModel } from "@/components/status-update-model";

const ITEMS_PER_PAGE = 8;

const ShowAppointPage = () => {
  const [loading, setLoading] = useState(false);
  const [appointList, setAppointList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { user } = useContext(userContext);
  const totalData = appointList.length;
  const totalPages = Math.ceil(totalData / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  const currentData = appointList.slice(startIndex, endIndex);

  const fetchAppointByUser = async () => {
    setLoading(true);
    try {
      const res = await showAppointOfDoctor();

      setAppointList(res.data.appointment);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
      setLoading(false);
    }
  };

  const handelDeleteSuccess = (deletedId) => {
    return setAppointList((prv) =>
      prv.filter((appoint) => appoint.id !== deletedId)
    );
  };

  const handelUpdateSuccess = (updatedAppoint) => {
    return setAppointList((prev) =>
      prev.map((item) =>
        item.id === updatedAppoint.id ? { ...item, ...updatedAppoint } : item
      )
    );
  };

  const toLocalISODate = (date) => {
    if (!date) return "-";
    const d = new Date(date);
    const offset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - offset).toISOString().split("T")[0];
  };

  const statusOption = ["Pending", "Accepted", "Completed", "Reject"];
  useEffect(() => {
    fetchAppointByUser();
  }, [user?.id]);

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>Your Appointment List</CardTitle>
          <CardDescription>All appointments by patients</CardDescription>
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
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  {/* <TableHead>Doctor Name</TableHead>

                  <TableHead>Contact Number</TableHead> */}
                  <TableHead>Status</TableHead>

                  <TableHead className={"text-center"}>Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {currentData.map((item, i) => (
                  <TableRow key={item.id}>
                    <TableCell className="max-w-60 truncate">
                      {toLocalISODate(item.dateTime)}
                    </TableCell>
                    <TableCell className="max-w-60 truncate">
                      {item.dateTime.split("T")[1].slice(0, 5)}
                    </TableCell>

                    <TableCell className="max-w-60  truncate">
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
                          className="bg-yellow-500 text-white dark:bg-yellow-600"
                        >
                          {item.status}
                        </Badge>
                      ) : item.status === "Completed" ? (
                        <Badge
                          variant="secondary"
                          className="bg-green-500 text-white dark:bg-green-600"
                        >
                          {item.status}
                        </Badge>
                      ) : (
                        <Badge
                          variant="secondary"
                          className="bg-red-500 text-white  dark:bg-red-600"
                        >
                          {item.status}
                        </Badge>
                      )}
                    </TableCell>

                    <TableCell className={"flex gap-2 justify-center"}>
                      <StatusUpadteModel
                        icon={<PencilIcon />}
                        appointId={item.id}
                        options={statusOption}
                        status={item.status}
                        statusUpdate={statusUpdate}
                        title="Update Appointment Status"
                        onSuccess={handelUpdateSuccess}
                      />
                      <DeleteModel
                        icon={<Trash2 />}
                        title="Delete Appointment"
                        actionId={item.id}
                        onDelete={deleteAppoint}
                        onSuccess={handelDeleteSuccess}
                        description="Do you want to delete your appointment"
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

export default ShowAppointPage;
