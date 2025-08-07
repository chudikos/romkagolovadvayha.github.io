'use strict';

angular.module('passwordGeneratorApp')
    .controller('MainController', ['$scope', function ($scope) {

        $scope.options = {
            length: 12,
            uppercase: true,
            lowercase: true,
            numbers: true,
            symbols: false,
            exclude: '',
            quantity: 1
        };

        $scope.passwords = [];

        var charsets = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*'
        };

        $scope.generatePasswords = function () {
            $scope.passwords = [];
            var charset = '';

            if ($scope.options.uppercase) {
                charset += charsets.uppercase;
            }
            if ($scope.options.lowercase) {
                charset += charsets.lowercase;
            }
            if ($scope.options.numbers) {
                charset += charsets.numbers;
            }
            if ($scope.options.symbols) {
                charset += charsets.symbols;
            }

            if ($scope.options.exclude) {
                charset = charset.split('').filter(function (char) {
                    return $scope.options.exclude.indexOf(char) === -1;
                }).join('');
            }

            if (charset === '') {
                alert('Пожалуйста, выберите хотя бы один тип символов.');
                return;
            }

            for (var i = 0; i < $scope.options.quantity; i++) {
                var password = '';
                for (var j = 0; j < $scope.options.length; j++) {
                    password += charset.charAt(Math.floor(Math.random() * charset.length));
                }
                $scope.passwords.push(password);
            }
        };

        $scope.copyToClipboard = function (password) {
            var textarea = document.createElement('textarea');
            textarea.value = password;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            alert('Пароль скопирован в буфер обмена');
        };
    }]);
