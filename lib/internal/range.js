export default function range(size) {
    const result = Array(size);
    while (size--) {
        result[size] = size;
    }
    return result;
}
