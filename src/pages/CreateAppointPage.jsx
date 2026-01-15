import React, { useContext, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Spinner } from "@/components/ui/spinner";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "react-toastify";

import { ChevronDownIcon } from "lucide-react";
import SelectInput from "@/components/SelectInput";
import { createAppoint } from "@/api/taskAPI";
import { userContext } from "@/context/userProvider";

const CreateAppointPage = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { allDoctors = [], fetchAllDoctors } = useContext(userContext);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      date: undefined,
      time: "09:30:00",
      doctorId: "",
    },
  });
  const onSubmit = async (data) => {
    setLoading(true);
    const { date, time, doctorId } = data;

    const [hours, minutes, seconds] = time.split(":").map(Number);

    const appointmentDate = new Date(date);
    appointmentDate.setHours(hours, minutes, seconds || 0);

    const dateTime = appointmentDate.toString().slice(0, 21).replace("T", " ");

    try {
      const res = await createAppoint({ dateTime, doctorId });

      if (res.data.msg) {
        toast.success(res.data.msg);
        reset();
      } else {
        toast.error(res.data.msg);
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllDoctors();
  }, []);

  return (
    <div className="flex justify-center">
      <Card className="w-2xl">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup className="gap-5">
              {loading ? (
                <div className="flex items-center space-x-2">
                  <Spinner className="size-6" />
                  <h1 className="text-2xl font-bold">
                    Creating Appointment...
                  </h1>
                </div>
              ) : (
                <h1 className="text-2xl font-bold">Create your Appointment</h1>
              )}

              <div className="flex gap-4 justify-center items-center">
                {/* Date Picker */}
                <div className="flex flex-col gap-3">
                  <Label>Date</Label>

                  <Controller
                    name="date"
                    control={control}
                    rules={{ required: "Date is required" }}
                    render={({ field }) => (
                      <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-40 justify-between font-normal"
                          >
                            {field.value
                              ? field.value.toLocaleDateString()
                              : "Select date"}
                            <ChevronDownIcon />
                          </Button>
                        </PopoverTrigger>

                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={(date) => {
                              field.onChange(date);
                              setOpen(false);
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  />

                  {errors.date && (
                    <p className="text-sm text-red-500">
                      {errors.date.message}
                    </p>
                  )}
                </div>

                {/* Time Picker */}
                <div className="flex flex-col gap-3">
                  <Label>Time</Label>

                  <Controller
                    name="time"
                    control={control}
                    rules={{ required: "Time is required" }}
                    render={({ field }) => (
                      <Input type="time" step="1" {...field} />
                    )}
                  />

                  {errors.time && (
                    <p className="text-sm text-red-500">
                      {errors.time.message}
                    </p>
                  )}
                </div>
                <div className="flex col-1 w-full gap-3">
                  <SelectInput
                    label="Select Doctors"
                    control={control}
                    name="doctorId"
                    options={allDoctors}
                    placeholder="Select Doctors"
                  />
                </div>
              </div>

              <Button
                disabled={loading}
                className={"cursor-pointer"}
                type="submit"
              >
                Create Appointment
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreateAppointPage;
