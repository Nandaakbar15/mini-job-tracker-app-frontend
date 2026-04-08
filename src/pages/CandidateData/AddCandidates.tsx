/* eslint-disable @typescript-eslint/no-unused-vars */
import axios from "axios";
import ComponentCard from "../../components/common/ComponentCard";
import Label from "../../components/form/Label";
import Input from "../../components/form/input/InputField";
import Select from "../../components/form/Select";
import { useState } from "react";
import Alert from "../../components/ui/alert/Alert";
import { Status } from "../../types/Candidates";
import { Link, useNavigate } from "react-router";
import PageMeta from "../../components/common/PageMeta";

export default function AddCandidates() {
  const [name, setNames] = useState("");
  const [age, setAges] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState<Status>("applied");
  const navigate = useNavigate();

  const statusOptions = [
    { value: "applied", label: "Applied" },
    { value: "interview", label: "Interview" },
    { value: "rejected", label: "Rejected" },
    { value: "ghosted", label: "Ghosted" },
  ];
  const [alert, setAlert] = useState(false);
  const [message, setMessage] = useState("");

  const AddCandidates = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/addnewcandidates",
        {
          name: name,
          age: parseInt(age),
          position: position,
          status,
        },
      );

      setAlert(true);
      setMessage(response.data.message);

      setTimeout(() => {
        setAlert(false);
        navigate("/applicant-data");
      }, 3000);
    } catch (error) {
      console.error("Error : ", error);

      setAlert(true);
      setMessage("Error, could not add the data!");
    }
  };

  const handleSelectChange = (value: string) => {
    setStatus(value as Status); // Casting ke tipe Status
  };
  return (
    <>
      <PageMeta
        title="Add Candidates Form"
        description="An form to add new candidates"
      />
      <ComponentCard title="Add Candidates">
        <div className="space-y-6">
          <form onSubmit={AddCandidates}>
            {alert && (
              <Alert
                title="Success Message"
                variant="success"
                message={message}
              />
            )}
            <div className="mb-5">
              <Label htmlFor="name">Name</Label>
              <Input
                type="text"
                id="name"
                name="Name"
                placeholder="Enter Candidates Names"
                onChange={(e) => setNames(e.target.value)}
              />
            </div>
            <div className="mb-5">
              <Label htmlFor="age">Age</Label>
              <Input
                type="number"
                id="age"
                name="age"
                placeholder="Enter Candidates Age"
                onChange={(e) => setAges(e.target.value)}
              />
            </div>
            <div className="mb-5">
              <Label htmlFor="position">Position</Label>
              <Input
                type="text"
                id="position"
                name="Position"
                placeholder="Enter Candidates Position"
                onChange={(e) => setPosition(e.target.value)}
              />
            </div>
            <div className="mb-5">
              <Label>Status</Label>
              <Select
                options={statusOptions}
                placeholder="Select an option"
                onChange={handleSelectChange}
                className="dark:bg-dark-900"
                defaultValue={status}
              />
            </div>
            <div className="mb-5">
              <button className="inline-block rounded-lg px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white">
                Add
              </button>
            </div>
          </form>
          <div className="mb-5">
            <Link
              to={"/applicant-data"}
              className="inline-block rounded-lg px-4 py-2 bg-red-500 hover:bg-red-600 text-white"
            >
              Back
            </Link>
          </div>
        </div>
      </ComponentCard>
    </>
  );
}
