"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { aidOptions, destinationOptions, educationOptions, englishOptions, fieldOptions, gradingOptions, intakeOptions, levelOptions, maxMarks, subjectOptions } from "@/lib/discovery/profile";
import { setProfile, useDiscovery } from "@/lib/discovery/store";
import FieldPicker from "../forms/FieldPicker";
import Flag from "../Flag";
import Chips from "./Chips";
import NumberField from "./NumberField";

export const destinationPicks = [{ value: "", label: "Any country" }, ...destinationOptions.map((d) => ({ ...d, visual: <Flag country={d.label} round size={24} /> }))];

/** Asks four things first; the rest stays folded until the student wants it. */
export default function ProfileForm() {
  const { profile: p } = useDiscovery();
  const [more, setMore] = useState(false);
  return (
    <div className="space-y-7 pt-3">
      <Chips label="What do you want to study for?" options={levelOptions} value={p.level} onChange={(level) => setProfile({ level })} />
      <Chips label="Which field?" options={fieldOptions} value={p.field} onChange={(field) => setProfile({ field })} />
      <FieldPicker label="Destination" options={destinationPicks} searchable value={p.destination ?? ""} onChange={(v) => setProfile({ destination: v || undefined })} />
      <NumberField label="Budget a year, tuition and living (₹)" value={p.budgetInr} onChange={(budgetInr) => setProfile({ budgetInr })} max={1e8} />

      <div>
        <button type="button" aria-expanded={more} onClick={() => setMore(!more)} className="flex min-h-12 w-full items-center justify-between border-y border-line py-3 text-left font-medium">
          Education, English and scholarships
          <ChevronDown className={`size-5 transition-transform ${more ? "rotate-180" : ""}`} />
        </button>
        {more && (
          <div className="space-y-7 pt-6">
            <Chips label="Where are you now?" options={educationOptions} value={p.education} onChange={(education) => setProfile({ education })} />
            <Chips label="What did you study?" options={subjectOptions} value={p.subject} onChange={(subject) => setProfile({ subject })} />
            <Chips label="How are your marks given?" options={gradingOptions} value={p.grading} onChange={(grading) => setProfile({ grading, marks: undefined })} />
            {p.grading && <NumberField label={`Your marks, out of ${maxMarks[p.grading]}`} value={p.marks} onChange={(marks) => setProfile({ marks })} max={maxMarks[p.grading]} />}
            <NumberField label="Year you finished or will finish" value={p.year} onChange={(year) => setProfile({ year })} min={1980} max={2040} plain />
            <Chips label="Intake" options={intakeOptions()} value={p.intake} onChange={(intake) => setProfile({ intake })} />
            <Chips label="English test" options={englishOptions} value={p.english} onChange={(english) => setProfile({ english })} />
            {p.english === "passed" && <NumberField label="Overall IELTS score, if you took IELTS" value={p.ielts} onChange={(ielts) => setProfile({ ielts })} max={9} />}
            <Chips label="Scholarship" options={aidOptions} value={p.aid} onChange={(aid) => setProfile({ aid })} />
          </div>
        )}
      </div>
      <p className="text-sm text-muted">Saved on this device only, with no account. Marks and scores are forgotten when you close the tab.</p>
    </div>
  );
}
