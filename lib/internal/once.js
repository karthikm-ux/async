export default function once(fn) {
    function wrapper (...args) {
        if (fn === null) return;
        const callFn = fn;
        fn = null;
        callFn.apply(this, args);
    }
    Object.assign(wrapper, fn)
    return wrapper
}
