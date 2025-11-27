 // Load existing students
    const stored = localStorage.getItem('tigerStudents');
    let students = stored ? JSON.parse(stored) : [];

    const form = document.getElementById('registerForm');
    const list = document.getElementById('studentList');

    function renderStudents() {
      if (!students.length) {
        list.innerHTML = '<p style="opacity:0.7;margin-top:12px;">No students registered yet.</p>';
        return;
      }
      list.innerHTML = students.map((s, i) => {
        return `<div class="student">
                  <strong>${i+1}. ${escapeHtml(s.name)}</strong><br>
                  ${escapeHtml(s.age)} • ${escapeHtml(s.phone)} • ${escapeHtml(s.email)}
                </div>`;
      }).join('');
    }

    form.addEventListener('submit', function(e){
      e.preventDefault();

      const newStudent = {
        name: document.getElementById('name').value.trim(),
        age: document.getElementById('age').value,
        phone: document.getElementById('phone').value.trim(),
        email: document.getElementById('email').value.trim()
      };

      // basic validation
      if (!newStudent.name || !newStudent.phone || !newStudent.email) {
        alert('Please fill name, phone and email.');
        return;
      }

      students.push(newStudent);
      localStorage.setItem('tigerStudents', JSON.stringify(students));

      console.log('User Registered:', newStudent);
      renderStudents();
      form.reset();
      alert('Registration saved! 🎉');
    });

    // minimal escaping to avoid HTML injection from inputs
    function escapeHtml(str) {
      if (!str) return '';
      return str.replace(/[&<>"]/g, function(c) {
        return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];
      });
    }

    // Render at load
    renderStudents();


  function scrollToForm() {
    const formSection = document.getElementById("achieve");
    formSection.scrollIntoView({ behavior: "smooth" });
  }
