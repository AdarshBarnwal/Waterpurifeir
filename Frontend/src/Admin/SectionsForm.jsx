import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

// Used for Services Card and Why Choose Waterjet.
// Both have heading, subHeading and a list of sections.
function SectionsForm({ title, endpoint, sectionFields }) {
  const newSection = () =>
    Object.fromEntries(sectionFields.map((field) => [field.name, ""]));
  const newForm = () => ({ heading: "", subHeading: "", sections: [newSection()] });

  const [data, setData] = useState(newForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSectionChange = (index, name, value) => {
    setData((prev) => ({
      ...prev,
      sections: prev.sections.map((section, i) =>
        i === index ? { ...section, [name]: value } : section
      ),
    }));
  };

  const addSection = () => {
    setData((prev) => ({ ...prev, sections: [...prev.sections, newSection()] }));
  };

  const removeSection = (index) => {
    setData((prev) => ({ ...prev, sections: prev.sections.filter((_, i) => i !== index) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:8080/${endpoint}`, data);
      toast.success(`${title} added!`);
      setData(newForm());
    } catch (error) {
      toast.error(error.response?.data?.error || `Failed to add ${title}`);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h2>Add {title}</h2>
          <p>{data.sections.length} section(s)</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-card">
          <h3>Heading</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Heading</label>
              <input name="heading" value={data.heading} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Sub Heading</label>
              <input name="subHeading" value={data.subHeading} onChange={handleChange} required />
            </div>
          </div>
        </div>

        {data.sections.map((section, index) => (
          <div className="form-card" key={index}>
            <h3>Section {index + 1}</h3>
            <div className="form-grid">
              {sectionFields.map((field) => (
                <div className="form-group" key={field.name}>
                  <label>{field.label}</label>
                  <input
                    type={field.type || "text"}
                    value={section[field.name]}
                    onChange={(e) => handleSectionChange(index, field.name, e.target.value)}
                    required
                  />
                </div>
              ))}
              {data.sections.length > 1 && (
                <button type="button" className="btn-delete" onClick={() => removeSection(index)}>
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}

        <div className="form-grid">
          <button type="button" className="btn-back" style={{ marginBottom: 0 }} onClick={addSection}>
            + Add Section
          </button>
          <button type="submit" className="btn-primary">
            Save {title}
          </button>
        </div>
      </form>
    </>
  );
}

export default SectionsForm;
