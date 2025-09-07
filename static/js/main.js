/**
 * ToolBox Depot - Main JavaScript File
 * Provides interactive functionality for the e-commerce platform
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initializeFormValidation();
    initializeImagePreviews();
    initializeQuantityControls();
    initializeSearchEnhancements();
    initializeCartFunctionality();
    initializeAdminFeatures();
    initializeTooltips();
    initializeLoadingStates();
    
    console.log('ToolBox Depot JavaScript initialized');
});

/**
 * Form Validation Enhancements
 */
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            }
            form.classList.add('was-validated');
        });
        
        // Real-time validation for specific fields
        const emailFields = form.querySelectorAll('input[type="email"]');
        emailFields.forEach(field => {
            field.addEventListener('blur', validateEmail);
        });
        
        const passwordFields = form.querySelectorAll('input[type="password"]');
        passwordFields.forEach(field => {
            field.addEventListener('input', validatePassword);
        });
    });
}

function validateEmail(e) {
    const field = e.target;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (field.value && !emailRegex.test(field.value)) {
        field.setCustomValidity('Please enter a valid email address');
    } else {
        field.setCustomValidity('');
    }
}

function validatePassword(e) {
    const field = e.target;
    const minLength = 6;
    
    if (field.value.length < minLength && field.value.length > 0) {
        field.setCustomValidity(`Password must be at least ${minLength} characters long`);
    } else {
        field.setCustomValidity('');
    }
    
    // Check for password confirmation
    const confirmField = document.querySelector('input[name="password2"]');
    if (confirmField && field.name === 'password') {
        if (confirmField.value && confirmField.value !== field.value) {
            confirmField.setCustomValidity('Passwords do not match');
        } else {
            confirmField.setCustomValidity('');
        }
    }
}

/**
 * Image Preview Functionality
 */
function initializeImagePreviews() {
    const imageInputs = document.querySelectorAll('input[type="file"][accept*="image"]');
    
    imageInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    showImagePreview(input, e.target.result);
                };
                reader.readAsDataURL(file);
            }
        });
    });
}

function showImagePreview(input, imageSrc) {
    let previewContainer = input.parentNode.querySelector('.image-preview');
    
    if (!previewContainer) {
        previewContainer = document.createElement('div');
        previewContainer.className = 'image-preview mt-2';
        input.parentNode.appendChild(previewContainer);
    }
    
    previewContainer.innerHTML = `
        <div class="card" style="max-width: 200px;">
            <img src="${imageSrc}" class="card-img-top" alt="Preview" style="height: 150px; object-fit: cover;">
            <div class="card-body p-2">
                <small class="text-muted">Preview</small>
            </div>
        </div>
    `;
}

/**
 * Quantity Controls for Product Pages
 */
function initializeQuantityControls() {
    const quantityInputs = document.querySelectorAll('input[name="quantity"]');
    
    quantityInputs.forEach(input => {
        const container = document.createElement('div');
        container.className = 'input-group';
        container.style.width = 'auto';
        
        const decreaseBtn = document.createElement('button');
        decreaseBtn.className = 'btn btn-outline-secondary';
        decreaseBtn.type = 'button';
        decreaseBtn.innerHTML = '<i class="fas fa-minus"></i>';
        decreaseBtn.addEventListener('click', () => changeQuantity(input, -1));
        
        const increaseBtn = document.createElement('button');
        increaseBtn.className = 'btn btn-outline-secondary';
        increaseBtn.type = 'button';
        increaseBtn.innerHTML = '<i class="fas fa-plus"></i>';
        increaseBtn.addEventListener('click', () => changeQuantity(input, 1));
        
        input.parentNode.insertBefore(container, input);
        container.appendChild(decreaseBtn);
        container.appendChild(input);
        container.appendChild(increaseBtn);
        
        input.className = 'form-control text-center';
    });
}

function changeQuantity(input, change) {
    const currentValue = parseInt(input.value) || 1;
    const maxValue = parseInt(input.max) || 999;
    const minValue = parseInt(input.min) || 1;
    
    const newValue = Math.min(Math.max(currentValue + change, minValue), maxValue);
    input.value = newValue;
}

/**
 * Search Enhancements
 */
function initializeSearchEnhancements() {
    const searchForm = document.querySelector('form[action*="product"]');
    const searchInput = document.querySelector('input[name="search"]');
    
    if (searchInput) {
        // Add search suggestions (basic implementation)
        searchInput.addEventListener('input', debounce(handleSearchInput, 300));
        
        // Clear search functionality
        if (searchInput.value) {
            addClearSearchButton(searchInput);
        }
    }
}

function handleSearchInput(e) {
    const query = e.target.value.trim();
    
    if (query.length >= 2) {
        // Here we could add search suggestions
        // For now, just show a loading indicator
        showSearchLoading(e.target);
    } else {
        hideSearchLoading(e.target);
    }
}

function showSearchLoading(input) {
    let loader = input.parentNode.querySelector('.search-loader');
    if (!loader) {
        loader = document.createElement('div');
        loader.className = 'search-loader position-absolute';
        loader.style.cssText = 'right: 40px; top: 50%; transform: translateY(-50%); pointer-events: none;';
        loader.innerHTML = '<i class="fas fa-spinner fa-spin text-muted"></i>';
        input.parentNode.style.position = 'relative';
        input.parentNode.appendChild(loader);
    }
}

function hideSearchLoading(input) {
    const loader = input.parentNode.querySelector('.search-loader');
    if (loader) {
        loader.remove();
    }
}

function addClearSearchButton(input) {
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'btn btn-link position-absolute';
    clearBtn.style.cssText = 'right: 80px; top: 50%; transform: translateY(-50%); z-index: 10; padding: 0; color: #6c757d;';
    clearBtn.innerHTML = '<i class="fas fa-times"></i>';
    clearBtn.title = 'Clear search';
    
    clearBtn.addEventListener('click', function() {
        input.value = '';
        window.location.href = window.location.pathname;
    });
    
    input.parentNode.style.position = 'relative';
    input.parentNode.appendChild(clearBtn);
}

/**
 * Cart Functionality Enhancements
 */
function initializeCartFunctionality() {
    // Animate cart additions
    const addToCartButtons = document.querySelectorAll('a[href*="add_to_cart"]');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            animateCartAddition(button);
        });
    });
    
    // Cart quantity updates (if we add AJAX later)
    const cartQuantityInputs = document.querySelectorAll('.cart-quantity');
    cartQuantityInputs.forEach(input => {
        input.addEventListener('change', debounce(updateCartQuantity, 500));
    });
}

function animateCartAddition(button) {
    const originalText = button.innerHTML;
    const originalClass = button.className;
    
    button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Adding...';
    button.className = button.className.replace('btn-primary', 'btn-success');
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-check me-2"></i>Added!';
    }, 800);
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.className = originalClass;
        button.disabled = false;
    }, 2000);
}

function updateCartQuantity(e) {
    const input = e.target;
    const newQuantity = parseInt(input.value);
    
    if (newQuantity > 0) {
        // Here we could add AJAX to update cart without page reload
        console.log(`Updating cart quantity to ${newQuantity}`);
    }
}

/**
 * Admin Features
 */
function initializeAdminFeatures() {
    // Confirm delete actions
    const deleteButtons = document.querySelectorAll('a[href*="delete"], a[onclick*="confirm"]');
    deleteButtons.forEach(button => {
        if (!button.onclick) {
            button.addEventListener('click', function(e) {
                if (!confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
                    e.preventDefault();
                }
            });
        }
    });
    
    // Status update animations
    const statusButtons = document.querySelectorAll('a[href*="update_order_status"]');
    statusButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            animateStatusUpdate(button);
        });
    });
    
    // Auto-save draft functionality for forms
    initializeAutoSave();
}

function animateStatusUpdate(button) {
    const originalText = button.textContent;
    button.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i>Updating...';
    button.classList.add('disabled');
}

function initializeAutoSave() {
    const adminForms = document.querySelectorAll('.admin form[method="POST"]');
    
    adminForms.forEach(form => {
        const formId = form.id || 'form_' + Date.now();
        form.id = formId;
        
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('input', debounce(() => {
                saveFormDraft(formId, form);
            }, 1000));
        });
        
        // Load saved draft
        loadFormDraft(formId, form);
    });
}

function saveFormDraft(formId, form) {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        if (key !== 'csrf_token') {
            data[key] = value;
        }
    }
    
    localStorage.setItem(`draft_${formId}`, JSON.stringify(data));
    showAutoSaveIndicator();
}

function loadFormDraft(formId, form) {
    const draft = localStorage.getItem(`draft_${formId}`);
    if (draft) {
        try {
            const data = JSON.parse(draft);
            Object.keys(data).forEach(key => {
                const field = form.querySelector(`[name="${key}"]`);
                if (field && field.type !== 'file') {
                    field.value = data[key];
                }
            });
        } catch (e) {
            console.log('Error loading draft:', e);
        }
    }
}

function showAutoSaveIndicator() {
    let indicator = document.querySelector('.autosave-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'autosave-indicator position-fixed';
        indicator.style.cssText = 'top: 20px; right: 20px; z-index: 1050;';
        document.body.appendChild(indicator);
    }
    
    indicator.innerHTML = `
        <div class="alert alert-info alert-dismissible fade show" role="alert">
            <i class="fas fa-save me-2"></i>Draft saved automatically
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    setTimeout(() => {
        const alert = indicator.querySelector('.alert');
        if (alert) {
            alert.remove();
        }
    }, 3000);
}

/**
 * Initialize Bootstrap Tooltips
 */
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

/**
 * Loading States
 */
function initializeLoadingStates() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function() {
            const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.innerHTML || submitBtn.value;
                submitBtn.disabled = true;
                
                if (submitBtn.tagName === 'BUTTON') {
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
                } else {
                    submitBtn.value = 'Processing...';
                }
                
                // Re-enable after timeout (fallback)
                setTimeout(() => {
                    submitBtn.disabled = false;
                    if (submitBtn.tagName === 'BUTTON') {
                        submitBtn.innerHTML = originalText;
                    } else {
                        submitBtn.value = originalText;
                    }
                }, 10000);
            }
        });
    });
}

/**
 * Utility Functions
 */

// Debounce function to limit rapid function calls
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll to element
function scrollToElement(element, offset = 0) {
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;
    
    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 1050; max-width: 400px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Local storage helpers
const Storage = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Error saving to localStorage:', e);
            return false;
        }
    },
    
    get: function(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return defaultValue;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Error removing from localStorage:', e);
            return false;
        }
    }
};

// Performance monitoring
const Performance = {
    mark: function(name) {
        if (window.performance && window.performance.mark) {
            window.performance.mark(name);
        }
    },
    
    measure: function(name, startMark, endMark) {
        if (window.performance && window.performance.measure) {
            window.performance.measure(name, startMark, endMark);
        }
    }
};

// Error logging
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', {
        message: e.message,
        filename: e.filename,
        lineno: e.lineno,
        colno: e.colno,
        error: e.error
    });
});

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    // Skip to main content with keyboard
    if (e.key === 'Tab' && !e.shiftKey && e.target === document.body) {
        const mainContent = document.querySelector('main');
        if (mainContent) {
            mainContent.focus();
        }
    }
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Storage,
        Performance,
        debounce,
        scrollToElement,
        formatCurrency,
        showNotification
    };
}
