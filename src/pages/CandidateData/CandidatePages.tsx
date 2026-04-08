/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import axios from "axios";
import { useEffect, useState } from "react";
import { Candidates } from "../../types/Candidates";
import { Link } from "react-router";
import PageMeta from "../../components/common/PageMeta";
import Alert from "../../components/ui/alert/Alert";

export default function CandidateDataPages() {
  const [candidates, setCandidates] = useState<Candidates[]>([]);
  const [showAlert, setShowAlert] = useState(false);
  const [message, setMessage] = useState("");

  const GetAllCandidates = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/v1/getallcandidates",
      );
      setCandidates(response.data.data);
    } catch (error) {
      console.error("Error : ", error);
    }
  };

  const DeleteCandidates = async (id: number) => {
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/v1/deletecandidates/${id}`,
      );

      setShowAlert(true);
      setMessage(response.data.message);

      // refresh the data
      GetAllCandidates();

      setTimeout(() => {
        setShowAlert(false);
      }, 3000);
    } catch (error) {
      console.error("Error : ", error);
    }
  };

  useEffect(() => {
    GetAllCandidates();
  }, []);

  return (
    <>
      <PageMeta title="Candidates Data" description="Candidates Data Table" />
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-w-full overflow-x-auto">
          <div className="py-4 px-3">
            <h1 className="font-bold text-2xl mb-4">Candidates Data</h1>
            <Link
              to={"/add-candidates"}
              className="inline-block rounded-lg bg-brand-500 px-4 py-2 text-white mb-3"
            >
              Add Candidates
            </Link>
          </div>
          {showAlert && (
            <Alert variant="error" title="Error Message" message={message} />
          )}
          <Table>
            {/* Table Header */}
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Name
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Age
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Position
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Status
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Action
                </TableCell>
              </TableRow>
            </TableHeader>

            {/* Table Body */}
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {candidates.map((data) => (
                <TableRow key={data.id}>
                  <TableCell className="px-5 py-4 sm:px-6 text-start">
                    <div className="flex items-center gap-3">
                      <div>
                        <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {data.name}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {data.age}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {data.position}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {data.status}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <Link
                      to={`/edit-candidates/${data.id}`}
                      className="flex items-center justify-center p-3 font-medium text-white rounded-lg bg-brand-500 text-theme-sm hover:bg-brand-600"
                    >
                      Edit
                    </Link>
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <button
                      className="flex items-center justify-center p-3 font-medium text-white rounded-lg bg-red-500 text-theme-sm hover:bg-red-600"
                      onClick={() => DeleteCandidates(data.id)}
                    >
                      Delete
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
