import React, { useContext, useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import TextInput from "@/components/TextInput";

import { Spinner } from "@/components/ui/spinner";

import { toast } from "react-toastify";

import SelectStatus from "@/components/select-status";
import { applyDoctor } from "@/api/doctorApi";

const ApplyForDoctorPage = () => {
  const [loading, setLoading] = useState(false);
  const SpecialistOption = [
    "MBBS (General medical doctor, basic training)",
    "Ortho (Bone and joint specialist, surgery)",
    "Dentist (Teeth and oral care expert)",
    "Cardiologist (Heart and blood vessel specialist)",
    "Dermatologist (Skin, hair, nail care expert)",
    "Gynecologist (Female reproductive system doctor)",
    "Pediatrician (Children's health and medicine doctor)",
    "Neurologist (Brain and nervous system specialist)",
    "ENT Specialist (Ear, nose, throat doctor)",
    "General Physician (Overall adult health management doctor)",
  ];

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      Specialist: "",
      fees: "",
    },
  });
  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const res = await applyDoctor(data);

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

  return (
    <div className="flex justify-center">
      <Card className="w-2xl">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup className="gap-5">
              {loading ? (
                <div className="flex items-center space-x-2">
                  <Spinner className="size-6" />
                  <h1 className="text-2xl font-bold">Applying for Doctor...</h1>
                </div>
              ) : (
                <h1 className="text-2xl font-bold">Apply For Doctor</h1>
              )}

              <div className="flex gap-4 justify-center items-center">
                <div className="flex col-1 w-full gap-3">
                  <SelectStatus
                    label="Specialist"
                    control={control}
                    name="Specialist"
                    placeholder="Specialist"
                    options={SpecialistOption}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <TextInput
                    name="fees"
                    label="Fees"
                    placeholder="Fees in Rs"
                    control={control}
                  />

                  {errors.time && (
                    <p className="text-sm text-red-500">
                      {errors.time.message}
                    </p>
                  )}
                </div>
              </div>

              <Button
                disabled={loading}
                className={"cursor-pointer"}
                type="submit"
              >
                Apply for Doctor
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ApplyForDoctorPage;
