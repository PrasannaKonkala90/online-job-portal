import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import JobCard from "./components/JobCard";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db } from "./firebase.config";

function App() {
  const [jobs, setJobs] = useState([]);
  const [customSearch, setCustomSearch] = useState(false);
  const [clearTrigger, setClearTrigger] = useState(false);

  // Load all jobs initially
  const fetchJobs = async () => {
    try {
      const jobsRef = collection(db, "jobs");
      const q = query(jobsRef, orderBy("postedOn", "desc"));
      const req = await getDocs(q);

      const tempJobs = [];

      req.forEach((job) => {
        tempJobs.push({
          id: job.id,
          ...job.data(),
          postedOn: job.data().postedOn.toDate(),
        });
      });

      setJobs(tempJobs);
      setCustomSearch(false); // hide clear filters button
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  // Filter jobs based on search criteria
  const fetchJobsCustom = async (jobCriteria) => {
    try {
      const jobsRef = collection(db, "jobs");
      const filters = [];

      if (jobCriteria.title) {
        filters.push(where("title", "==", jobCriteria.title));
      }

      if (jobCriteria.jobType) {
        filters.push(where("jobType", "==", jobCriteria.jobType));
      }

      if (jobCriteria.location) {
        filters.push(where("location", "==", jobCriteria.location));
      }

      if (jobCriteria.experience) {
        filters.push(where("experience", "==", jobCriteria.experience));
      }

      const q = query(jobsRef, ...filters, orderBy("postedOn", "desc"));
      const req = await getDocs(q);

      const tempJobs = [];

      req.forEach((job) => {
        tempJobs.push({
          id: job.id,
          ...job.data(),
          postedOn: job.data().postedOn.toDate(),
        });
      });

      setJobs(tempJobs);
      setCustomSearch(true); // show clear filters button after search
    } catch (error) {
      console.error("Error fetching filtered jobs:", error);
    }
  };

  // Clear filters + reload all jobs
  const clearFilters = async () => {
    await fetchJobs();
    setClearTrigger((prev) => !prev); // tell SearchBar to reset dropdowns
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div>
      <Navbar />
      <Header />

      <SearchBar fetchJobs={fetchJobsCustom} clearTrigger={clearTrigger} />

      {customSearch && (
        <div className="flex justify-end px-10 md:px-20 lg:px-40 mb-4">
          <button
            onClick={clearFilters}
            className="bg-blue-500 px-8 py-2 rounded-md text-white font-semibold"
          >
            Clear Filters
          </button>
        </div>
      )}

      {jobs.length > 0 ? (
        jobs.map((job) => <JobCard key={job.id} {...job} />)
      ) : (
        <p className="text-center mt-10 text-gray-500">No jobs found</p>
      )}
    </div>
  );
}

export default App;
