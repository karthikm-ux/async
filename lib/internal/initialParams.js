export default function (fn) {
    return function (...args/*, callback*/) {
        const callback = args.pop();
        return fn.call(this, args, callback);
    };
}
