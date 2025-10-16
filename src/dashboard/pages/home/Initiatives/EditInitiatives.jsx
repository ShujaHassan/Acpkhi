import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const EditInitiatives = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    logo: "",
    description: "",
    initiatives: "",
    text: "",
    heading: "",
    status: "active",
  });

  const [logoFile, setLogoFile] = useState(null); // 👈 file state

  useEffect(() => {
    const fetchInitiative = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/initiatives/${id}`);
        setFormData(res.data);
      } catch (err) {
        console.error("Failed to fetch initiative", err);
      }
    };
    fetchInitiative();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setLogoFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("initiatives", formData.initiatives);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("text", formData.text);
      formDataToSend.append("heading", formData.heading);
      formDataToSend.append("status", formData.status);

      if (logoFile) {
        formDataToSend.append("logo", logoFile); // 👈 new file
      } else {
        formDataToSend.append("logo", formData.logo); // 👈 old file name
      }

      await axios.put(`http://localhost:5000/api/initiatives/${id}`, formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Initiative updated successfully!");
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update initiative.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br py-10 px-6">
      <div className="max-w-8xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-blue-700 mb-2">Edit Initiative</h1>
          <p className="text-gray-500">Update the details of this initiative</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          encType="multipart/form-data"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-1 w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Logo (Image Upload)
  </label>

  {/* File Input */}
  <input
    type="file"
    name="logo"
    accept="image/*"
    onChange={handleFileChange}
    className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer 
               bg-gray-50 focus:outline-none file:mr-4 file:py-2 file:px-4 
               file:rounded-lg file:border-0 
               file:text-sm file:font-semibold 
               file:bg-blue-500 file:text-white 
               hover:file:bg-blue-600"
  />

  {/* Agar purana logo hai aur naya file select nahi kiya */}
  {formData.logo && !logoFile && (
    <img
      src={`http://localhost:5000/uploads/${formData.logo}`}
      alt="Logo Preview"
      className="mt-3 w-24 h-24 object-contain border rounded"
    />
  )}

  {/* Agar naya file select kiya hai */}
  {logoFile && (
    <img
      src={URL.createObjectURL(logoFile)}
      alt="New Logo Preview"
      className="mt-3 w-24 h-24 object-contain border rounded"
    />
  )}
</div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Heading</label>
            <input
              type="text"
              name="heading"
              value={formData.heading}
              onChange={handleChange}
              className="mt-1 w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Initiatives</label>
            <input
              type="text"
              name="initiatives"
              value={formData.initiatives}
              onChange={handleChange}
              className="mt-1 w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-300"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="mt-1 w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-300"
            ></textarea>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Text</label>
            <textarea
              name="text"
              value={formData.text}
              onChange={handleChange}
              rows="3"
              className="mt-1 w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-300"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="mt-1 w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-300"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="md:col-span-2 text-right">
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-2 rounded-md hover:bg-blue-700 shadow"
            >
              Update Initiative
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditInitiatives;
