export const Student = ({ studentName, studentAge, studentGender }) => {
  return (
    <div>
      <div
        style={{
          backgroundColor: studentGender === "male" ? "blue" : "pink",
        }}
      >
        Сурагчийн нэр:{studentName}, Сурагчийн нас:{studentAge}, {studentGender}
      </div>
    </div>
  );
};
