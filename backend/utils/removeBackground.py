from backgroundremover.bg import remove
import sys

def remove_background(input_path, output_path):
    try:
        # Read input image as bytes
        with open(input_path, 'rb') as f:
            input_data = f.read()
        
        # Remove background
        output_data = remove(input_data)
        
        # Write output image
        with open(output_path, 'wb') as f:
            f.write(output_data)
        
        return True
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        return False

if __name__ == "__main__":
    input_file = sys.argv[1]
    output_file = sys.argv[2]
    success = remove_background(input_file, output_file)
    sys.exit(0 if success else 1)
