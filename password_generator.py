import secrets
import string


def generate_password(length, use_uppercase, use_lowercase,
                      use_numbers, use_symbols):

    characters = ""

    if use_uppercase:
        characters += string.ascii_uppercase

    if use_lowercase:
        characters += string.ascii_lowercase

    if use_numbers:
        characters += string.digits

    if use_symbols:
        characters += string.punctuation

    if not characters:
        return None

    password = ''.join(secrets.choice(characters) for _ in range(length))

    return password


def main():

    print("=" * 40)
    print("          PASSWORD GENERATOR")
    print("=" * 40)

    print("\nCreate your own secure password!")

    # Get password length
    while True:
        try:
            length = int(input("\nEnter password length (8-64): "))

            if 8 <= length <= 64:
                break
            else:
                print("Please enter a length between 8 and 64.")

        except ValueError:
            print("Invalid input. Please enter a number.")

    # Character options
    print("\nSelect character types:")
    print("1. Uppercase letters (A-Z)")
    print("2. Lowercase letters (a-z)")
    print("3. Numbers (0-9)")
    print("4. Symbols (!@#$%^&*)")

    uppercase = input("\nInclude uppercase letters? (y/n): ").lower() == "y"
    lowercase = input("Include lowercase letters? (y/n): ").lower() == "y"
    numbers = input("Include numbers? (y/n): ").lower() == "y"
    symbols = input("Include symbols? (y/n): ").lower() == "y"

    # Generate password
    password = generate_password(
        length,
        uppercase,
        lowercase,
        numbers,
        symbols
    )

    if password is None:
        print("\nError: Please select at least one character type.")
        return

    # Display password
    print("\n" + "=" * 40)
    print("       YOUR GENERATED PASSWORD")
    print("=" * 40)

    print("\nPassword:", password)

    print("\nPassword length:", len(password), "characters")

    print("\nRemember to store your password safely!")
    print("=" * 40)


if __name__ == "__main__":
    main()
