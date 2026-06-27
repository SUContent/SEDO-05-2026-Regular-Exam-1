class UserService {
    constructor(storage) {
        this.storage = storage;
        this.defaultColor = '#ddd';
    }

    getDefaultColor() {
        return this.defaultColor;
    }

    getSavedColor() {
        return this.storage.getItem('selectedColor') || this.defaultColor;
    }

    saveColor(color) {
        if (!color) {
            return;
        }

        this.storage.setItem('selectedColor', color);
    }

    clearSavedColor() {
        this.storage.removeItem('selectedColor');
    }
}

window.UserService = UserService;
