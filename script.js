document.addEventListener('DOMContentLoaded', () => {
    // 1. Auth Toggle Feature Simulation
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'authToggleBtn';
    toggleBtn.className = 'btn auth-toggle-btn';
    document.body.appendChild(toggleBtn);

    // Initial state from localStorage or default to false
    let isAuthorized = localStorage.getItem('isAuthorized') === 'true';

    function updateToggleBtnUI() {
        if (isAuthorized) {
            toggleBtn.className = 'btn btn-success auth-toggle-btn';
            toggleBtn.innerHTML = '<i class="fas fa-user-check me-2"></i><span>محاكاة: حساب مصرح</span>';
        } else {
            toggleBtn.className = 'btn btn-secondary auth-toggle-btn';
            toggleBtn.innerHTML = '<i class="fas fa-user-times me-2"></i><span>محاكاة: غير مصرح</span>';
        }
    }

    function updateUploadPageAuth() {
        const uploadSection = document.getElementById('upload-form-section');
        const unauthorizedSection = document.getElementById('unauthorized-section');
        
        if (uploadSection && unauthorizedSection) {
            if (isAuthorized) {
                uploadSection.style.display = 'block';
                unauthorizedSection.style.display = 'none';
            } else {
                uploadSection.style.display = 'none';
                unauthorizedSection.style.display = 'block';
            }
        }
    }

    // Run initial setup
    updateToggleBtnUI();
    updateUploadPageAuth();

    // Toggle button click event
    toggleBtn.addEventListener('click', () => {
        isAuthorized = !isAuthorized;
        localStorage.setItem('isAuthorized', isAuthorized);
        updateToggleBtnUI();
        updateUploadPageAuth();
    });

    // 2. Upload Form Handling and Thumbnail Preview
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        const thumbnailInput = document.getElementById('thumbnailInput');
        const previewImg = document.getElementById('thumbnailPreview');
        const watermark = document.getElementById('watermarkPreview');
        const defaultText = document.getElementById('previewDefaultText');
        const successMsg = document.getElementById('uploadSuccessMessage');

        // Handle Image preview
        thumbnailInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewImg.src = e.target.result;
                    previewImg.style.display = 'block';
                    watermark.style.display = 'block'; // Show watermark overlay
                    defaultText.style.display = 'none';
                }
                reader.readAsDataURL(file);
            }
        });

        // Form Submission validation
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent actual form submission
            
            // Check HTML5 validation
            if (!uploadForm.checkValidity()) {
                e.stopPropagation();
                uploadForm.classList.add('was-validated');
                return;
            }

            // Simulate successful upload
            successMsg.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Reset form UI after simulated upload
            uploadForm.reset();
            uploadForm.classList.remove('was-validated');
            previewImg.style.display = 'none';
            watermark.style.display = 'none';
            defaultText.style.display = 'block';
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        });
    }
});
