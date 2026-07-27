// Welcome Button

function showWelcome() {

    alert(
        "Welcome to St. Philomena's Girls Higher Secondary School!"
    );

}


// Registration Form

document
    .getElementById("registrationForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        let firstName =
            document.getElementById("firstName").value;

        let lastName =
            document.getElementById("lastName").value;

        let dob =
            document.getElementById("dob").value;

        let address =
            document.getElementById("address").value;

        let genderElement =
            document.querySelector(
                'input[name="gender"]:checked'
            );

        let gender =
            genderElement ? genderElement.value : "";


        let email =
            document.getElementById("email").value;

        let phone =
            document.getElementById("phone").value;

        let department =
            document.getElementById("department").value;


        // Student Data

        let student = {

            firstName: firstName,

            lastName: lastName,

            dob: dob,

            address: address,

            gender: gender,

            email: email,

            phone: phone,

            department: department,

            registeredAt:
                new Date().toISOString()

        };


        // Save Registration
        // Firebase Realtime Database

        let studentsRef =
            window.firebaseRef(
                window.firebaseDB,
                "registrations"
            );


        let newStudentRef =
            window.firebasePush(
                studentsRef
            );


        window.firebaseSet(
            newStudentRef,
            student
        )
        .then(function() {

            document.getElementById(
                "successMessage"
            ).innerHTML =
                "Registration Successful! 🎉";


            document
                .getElementById(
                    "registrationForm"
                )
                .reset();

        })
        .catch(function(error) {

            console.error(
                "Registration Error:",
                error
            );


            document.getElementById(
                "successMessage"
            ).innerHTML =
                "Registration failed. Please try again.";

        });

    });


// Comment Form

document
    .getElementById("commentForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        let name =
            document.getElementById(
                "commentName"
            ).value;


        let comment =
            document.getElementById(
                "commentText"
            ).value;


        // Comment Data

        let newComment = {

            name: name,

            comment: comment,

            createdAt:
                new Date().toISOString()

        };


        // Save Comment
        // Firebase Realtime Database

        let commentsRef =
            window.firebaseRef(
                window.firebaseDB,
                "comments"
            );


        let newCommentRef =
            window.firebasePush(
                commentsRef
            );


        window.firebaseSet(
            newCommentRef,
            newComment
        )
        .then(function() {

            alert(
                "Comment submitted successfully! 🎉"
            );


            document
                .getElementById(
                    "commentForm"
                )
                .reset();

        })
        .catch(function(error) {

            console.error(
                "Comment Error:",
                error
            );


            alert(
                "Comment submission failed."
            );

        });

    });