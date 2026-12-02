
// ==========================================
// 1. إنشاء كلاس الطالب Student
// ==========================================

class Student {

    // Private Fields

    #grade1;
    #grade2;
    #grade3;
    #attendance;


    // Constructor

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || !name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;

    }


    // Setters لحماية الدرجات

    set grade1(value) {

        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }

        this.#grade1 = Number(value);

    }


    set grade2(value) {

        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }

        this.#grade2 = Number(value);

    }


    set grade3(value) {

        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }

        this.#grade3 = Number(value);

    }


    set attendance(value) {

        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }

        this.#attendance = Number(value);

    }


    // Getter لحساب متوسط الدرجات

    get average() {

        return (
            this.#grade1 +
            this.#grade2 +
            this.#grade3
        ) / 3;

    }


    // Getters لعرض الدرجات

    get grades() {

        return [
            this.#grade1,
            this.#grade2,
            this.#grade3
        ];

    }

    get studentAttendance() {

        return this.#attendance;

    }

}



// ==========================================
// 2. إنشاء مصفوفة الطلاب
// ==========================================

let studentsList = [];



// ==========================================
// 3. الوصول إلى عناصر HTML
// ==========================================

let studentName = document.getElementById("studentName");

let grade1 = document.getElementById("grade1");

let grade2 = document.getElementById("grade2");

let grade3 = document.getElementById("grade3");

let attendance = document.getElementById("attendance");


let addStudent = document.getElementById("addStudent");

let mercyBtn = document.getElementById("mercyBtn");


let errorBox = document.getElementById("errorBox");

let studentsBox = document.getElementById("studentsBox");

let reportBox = document.getElementById("reportBox");


let totalStudents = document.getElementById("totalStudents");

let successfulStudents = document.getElementById("successfulStudents");

let failedStudents = document.getElementById("failedStudents");



// ==========================================
// 4. دالة تحديث الإحصائيات
// ==========================================

function updateStatistics() {

    // إجمالي الطلاب

    totalStudents.textContent = studentsList.length;


    // الطلاب الناجحون

    let successful = studentsList.filter(function(student) {

        return student.average >= 50;

    });

    successfulStudents.textContent = successful.length;


    // الطلاب الأقل من 50

    let failed = studentsList.filter(function(student) {

        return student.average < 50;

    });

    failedStudents.textContent = failed.length;

}



// ==========================================
// 5. إضافة طالب جديد
// ==========================================

addStudent.onclick = function(event) {

    event.preventDefault();

    try {

        // مسح رسائل الخطأ القديمة

        errorBox.textContent = "";


        // إنشاء كائن جديد من Student

        let student = new Student(

            studentName.value,

            grade1.value,

            grade2.value,

            grade3.value,

            attendance.value

        );


        // إضافة الطالب إلى المصفوفة

        studentsList.push(student);


        // تحديث جدول الطلاب

        displayStudents();


        // تحديث الإحصائيات

        updateStatistics();


        // مسح التقرير القديم

        reportBox.innerHTML = "";


        // تفريغ الحقول

        document.getElementById("studentForm").reset();


    }

    catch(error) {

        // عرض الخطأ على الشاشة

        errorBox.textContent = error.message;

    }

};



// ==========================================
// 6. عرض الطلاب في الجدول
// ==========================================

function displayStudents() {

    studentsBox.innerHTML = "";


    if (studentsList.length === 0) {

        studentsBox.innerHTML = `

            <tr>

                <td colspan="7" class="empty-message">

                    لا يوجد طلاب مسجلون حتى الآن

                </td>

            </tr>

        `;

        return;

    }


    studentsList.forEach(function(student, index) {

        let row = document.createElement("tr");


        let cells = [

            index + 1,

            student.name,

            student.grades[0],

            student.grades[1],

            student.grades[2],

            student.studentAttendance + "%",

            student.average.toFixed(2)

        ];


        cells.forEach(function(value) {

            let cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });


        studentsBox.appendChild(row);

    });

}



// ==========================================
// 7. لجنة الرأفة Filter
// ==========================================

mercyBtn.onclick = function() {


    // استخراج الطلاب الذين متوسطهم من 40 إلى 49

    let strugglingStudents = studentsList.filter(function(student) {

        return student.average >= 40 &&
               student.average <= 49;

    });



    // ======================================
    // 8. إضافة درجات الرأفة Map
    // ======================================

    let mercyResults = strugglingStudents.map(function(student) {

        return {

            name: student.name,

            oldAverage: student.average,

            newAverage: student.average + 5

        };

    });



    // ======================================
    // 9. جمع المتوسطات Reduce
    // ======================================

    let total = mercyResults.reduce(function(sum, student) {

        return sum + student.newAverage;

    }, 0);



    // ======================================
    // 10. حساب المتوسط العام
    // ======================================

    let generalAverage = 0;


    if (mercyResults.length > 0) {

        generalAverage = total / mercyResults.length;

    }



    // ======================================
    // 11. عرض التقرير النهائي
    // ======================================

    if (mercyResults.length === 0) {

        reportBox.innerHTML = `

            <div class="report-empty">

                <i class="bi bi-info-circle"></i>

                لا يوجد طلاب متعثرون يستحقون الرأفة.

            </div>

        `;

        return;

    }


    // إنشاء التقرير باستخدام Template Literals

    reportBox.innerHTML = `

        <div class="report-container">

            <h5>

                <i class="bi bi-file-earmark-bar-graph"></i>

                التقرير النهائي للجنة الرأفة

            </h5>


            <div class="report-summary">


                <div class="report-item">

                    عدد الطلاب المتعثرين

                    <strong>

                        ${mercyResults.length}

                    </strong>

                </div>


                <div class="report-item">

                    المتوسط العام بعد الرأفة

                    <strong>

                        ${generalAverage.toFixed(2)}

                    </strong>

                </div>


            </div>


            <h6 class="mb-3">

                تفاصيل الطلاب المتعثرين

            </h6>


            ${mercyResults.map(function(student) {

                return `

                    <div class="report-student">

                        <strong>

                            اسم الطالب:

                            ${escapeHTML(student.name)}

                        </strong>

                        <br>

                        المتوسط قبل الرأفة:

                        ${student.oldAverage.toFixed(2)}

                        <br>

                        المتوسط بعد الرأفة:

                        <strong>

                            ${student.newAverage.toFixed(2)}

                        </strong>

                    </div>

                `;

            }).join("")}


            <div class="report-average">

                المتوسط العام لدرجات الطلاب بعد الرأفة:

                ${generalAverage.toFixed(2)}

            </div>


        </div>

    `;

};



// ==========================================
// 12. حماية أسماء الطلاب داخل التقرير
// ==========================================

function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function(char) {

        let entities = {

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#039;"

        };

        return entities[char];

    });

}



// ==========================================
// 13. منع إعادة تحميل الصفحة عند إرسال النموذج
// ==========================================

document.getElementById("studentForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

    }
);


// ==========================================
// 14. مسح رسالة الخطأ عند تفريغ النموذج
// ==========================================

document.getElementById("studentForm").addEventListener(
    "reset",
    function() {

        errorBox.textContent = "";

    }
);
