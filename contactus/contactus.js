const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const Toast = Swal.mixin({
        toast: true,
        position: "top",
        background: "#a970ff",
        color: "#fff",
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
        }
    });
    Toast.fire({
        icon: "success",
        title: "submited successfully"
    });

    form.reset();
});