export const dynamic = "force-static";  // ensures static generation

export default function DepartmentPage() {

  const department = {
    name: "CSE Department – KL University",
    description:
      "The Department of Computer Science & Engineering at KL University offers high-quality education, research opportunities, and industry collaborations.",
    courses: ["B.Tech CSE", "AI & ML", "Data Science"],
    hod: "Dr. S. Ramakrishna",
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>{department.name}</h1>
      <p>{department.description}</p>

      <h3>Courses Offered:</h3>
      <ul>
        {department.courses.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <h3>HOD:</h3>
      <p>{department.hod}</p>
    </div>
  );
}
