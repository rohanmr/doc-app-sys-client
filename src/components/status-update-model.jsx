import { useState, useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "react-toastify";

import { FieldGroup } from "@/components/ui/field";

import { useForm } from "react-hook-form";
import { statusUpdate, updateTask } from "@/api/taskAPI";
import { Spinner } from "@/components/ui/spinner";
import SelectStatus from "./select-status";

export function StatusUpadteModel({
  title,
  options,
  appointId,
  status,
  icon,
  statusUpdate,
  onSuccess,
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      status: status,
    },
  });

  const handelUpdateTaskForm = async (data) => {
    setLoading(true);
    console.log(data);
    try {
      const res = await statusUpdate(appointId, data);

      if (res.data.msg) {
        toast.success(res.data.msg);
        onSuccess?.({
          id: appointId,
          ...data,
        });
        setOpen(false);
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
    reset({
      status,
    });
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="cursor-pointer" variant="outline">
          {icon}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-106.25">
        <form onSubmit={handleSubmit(handelUpdateTaskForm)}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>

          <FieldGroup className="gap-4 font-medium text-base py-5">
            <div className="grid grid-cols-1 gap-5">
              <SelectStatus
                control={control}
                label="Status"
                name="status"
                placeholder="Select Status"
                options={options}
              />
            </div>
          </FieldGroup>

          <DialogFooter className={"pt-6"}>
            <Button
              type="button"
              variant="outline"
              className={"cursor-pointer"}
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button type="submit" className="cursor-pointer">
              {loading ? (
                <>
                  <Spinner className="size-4" />
                  <span>Saving...</span>
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
