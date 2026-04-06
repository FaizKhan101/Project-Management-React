import { forwardRef } from "react";

export default forwardRef(function Input(
  { label, type, name, textarea, ...props },
  ref,
) {
  const classes =
    "w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600";
  return (
    <p className="flex flex-col gap-1 my-4">
      <label
        className="text-sm font-bold uppercase text-stone-500"
        htmlFor={label}
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          ref={ref}
          {...props}
          className={classes}
          name={name}
          id={name}
        />
      ) : (
        <input
          ref={ref}
          {...props}
          className={classes}
          type={type}
          name={name}
          id={name}
        />
      )}
    </p>
  );
});
