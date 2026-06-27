document.addEventListener('DOMContentLoaded', function () {
    var colorInput = document.getElementById('color-input');
    var applyButton = document.getElementById('apply-btn');
    var resetButton = document.getElementById('reset-btn');
    var box = document.getElementById('box');

    if (!colorInput || !applyButton || !resetButton || !box || !window.UserService) {
        console.error('Homepage load error: required elements are missing.');
        return;
    }

    var userService = new window.UserService(window.localStorage);
    var savedColor = userService.getSavedColor();

    box.style.backgroundColor = savedColor;

    if (savedColor !== userService.getDefaultColor()) {
        colorInput.value = savedColor;
    }

    applyButton.addEventListener('click', function () {
        var selectedColor = colorInput.value;

        box.style.backgroundColor = selectedColor;
        userService.saveColor(selectedColor);
    });

    resetButton.addEventListener('click', function () {
        colorInput.value = '';
        box.style.backgroundColor = userService.getDefaultColor();
        userService.clearSavedColor();
    });
});
