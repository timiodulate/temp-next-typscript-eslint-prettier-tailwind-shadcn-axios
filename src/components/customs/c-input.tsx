import { cn } from "@/lib/utils/cn";
import { Field, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { InputGroup, InputGroupAddon } from "../ui/input-group";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { useState } from "react";

const CInput = ({
  formInput,
  inputValuesState,
  updateInput,
}: {
  formInput: any;
  inputValuesState: any;
  updateInput: any;
}) => {
  return (
    <Field
      className={cn(
        "col-span-2",
        formInput.size == "span-1" && "col-span-2 md:col-span-1",
      )}
    >
      <FieldLabel className="text-sm font-semibold">
        {formInput.label}
      </FieldLabel>

      {(formInput.type == "text" ||
        formInput.type == "tel" ||
        formInput.type == "email") && (
        <InputGroup className="h-12 w-full border border-[#E5E7EB] bg-white placeholder:text-neutral-500">
          <Input
            type={formInput.type}
            placeholder={formInput.placeholder}
            // className="h-12 w-full border border-[#E5E7EB] bg-white px-3 py-4 placeholder:text-neutral-500"
            className="border-none px-3 py-4 shadow-none placeholder:text-neutral-500"
            value={formInput.value(inputValuesState)}
            onChange={(e: any) => {
              formInput.onChange(e.target.value);
            }}
          />

          {formInput?.leftAddon && (
            <InputGroupAddon className="px-3 py-4">
              {/* <Search /> */}
              {formInput?.leftAddon}
            </InputGroupAddon>
          )}
        </InputGroup>
      )}

      {formInput.type == "textarea" && (
        <InputGroup className="w-full border border-[#E5E7EB] bg-white placeholder:text-neutral-500">
          <Textarea
            placeholder="Owner Summary"
            className="h-32 w-full border border-none px-3 py-4 placeholder:text-neutral-500"
            value={inputValuesState.ownerSummary}
            onChange={(e: any) => {
              updateInput(e.target.value);
            }}
          />

          {formInput.leftAddon && (
            <InputGroupAddon className="px-3 py-4">
              {/* <Search /> */}
              {formInput.leftAddon}
            </InputGroupAddon>
          )}
        </InputGroup>
      )}

      {formInput.type == "file" && (
        <CFileInput
          formInput={formInput}
          inputValuesState={inputValuesState}
          updateInput={updateInput}
        />
      )}
      {formInput.type == "select" && (
        <Select
          value={formInput.value(inputValuesState)}
          onValueChange={(value: string) => formInput.onChange(value)}
        >
          <SelectTrigger className="h-12 rounded-lg border border-[#E5E7EB] bg-white px-3 py-4 text-neutral-500 focus:ring-2 focus:ring-teal-500 focus:outline-none">
            <SelectValue placeholder={formInput.placeholder} />
          </SelectTrigger>
          <SelectContent>
            {formInput?.options?.map((option: any) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </Field>
  );
};

const CFileInput = ({
  formInput,
  inputValuesState,
  updateInput,
}: {
  formInput: any;
  inputValuesState: any;
  updateInput: any;
}) => {
  const [sanon, setSanon] = useState("no");
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  return (
    <div className="relative flex-1">
      <Input
        type="file"
        accept="image/png, image/jpeg"
        className="h-32 w-full border border-[#E5E7EB] bg-white px-3 py-4 placeholder:text-neutral-500"
        onChange={(e: any) => {
          updateInput(e.target.files[0]);
        }}
      />
    </div>
  );
};

export default CInput;
