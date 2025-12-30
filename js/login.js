   // Logika JavaScript untuk mengaktifkan animasi geser (sliding)
    const signUpButton = document.getElementById('signUp');
    const signInButton = document.getElementById('signIn');
    const container = document.getElementById('container');

    // Ketika tombol Daftar di panel overlay diklik
    signUpButton.addEventListener('click', () => {
        container.classList.add("right-panel-active");
    });

    // Ketika tombol Masuk di panel overlay diklik
    signInButton.addEventListener('click', () => {
        container.classList.remove("right-panel-active");
    });
