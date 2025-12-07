window.onload = function(){
    const form = document.querySelector("form");
    
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        const first_name = document.getElementById("first-name").value;
        const last_name = document.getElementById("last-name").value;
        const fullname = `${first_name} ${last_name}`;
        let parms = {
            name : fullname,
            message : document.getElementById("message").value,
            subject : document.getElementById("subject").value,
            email : document.getElementById("email").value,
        }
        emailjs
        .send("service_83eu5vp", "template_vi9wcjd", parms)
        .then(function(response){
            alert("Email Sent!");
            console.log("SUCESS!", response.status, response.text)
        }, function (error){
            alert("Failed to send!");
            console.log("$)$ EROOR!", error);
        });
    });
};