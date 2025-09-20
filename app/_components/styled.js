"use client";
import { Card } from "@/components/ui/card";

export default function Styled() {
  return (
    <div>
      {" "}
      <header className="w-full px-5 py-8">
        <div className="flex items-center justify-between">
          <h1 className="text-md md:text-lg font-semibold tracking-tight text-foreground">
            THE LATEST TRENDS.
          </h1>
          <h1 className="text-lg md:text-4xl font-semibold tracking-tight text-foreground">
            STYLED.
          </h1>
        </div>
      </header>
      <section className=" px-5 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          <Card className="group relative overflow-hidden border-0 shadow-none bg-card md:col-span-1">
            <div className="relative h-40 lg:h-60 overflow-hidden">
              <img
                src="https://www.next.co.uk/cms/resource/blob/1222032/6edd287dd4b27925cceb6403cb3bb38a/checks-tartans-data.jpg"
                alt="Checks & Tartans"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="py-2">
              <h3 className="text-xs font-semibold tracking-wide text-card-foreground">
                CHECKS & TARTANS
              </h3>
            </div>
          </Card>

          <Card className="group relative overflow-hidden border-0 shadow-none bg-card md:col-span-1">
            <div className="relative h-40 lg:h-60 overflow-hidden">
              <img
                src="https://www.next.co.uk/cms/resource/blob/1223382/7eac43265d0a501460431c30e75d7d0f/autumn-collection-data.jpg"
                alt="Autumn Collection"
                className="h-full w-full object-cover "
              />
            </div>
            <div className="py-2">
              <h3 className="text-xs font-semibold tracking-wide text-card-foreground">
                AUTUMN COLLECTION
              </h3>
            </div>
          </Card>

          <Card className="group relative overflow-hidden border-0 shadow-none bg-card md:col-span-1">
            <div className="relative h-40 lg:h-60 overflow-hidden">
              <img
                src="https://www.next.co.uk/cms/resource/blob/1227760/0eac28db298048caf51dfccd53adebaf/cardigans-29-0825-live-amend-data.jpg"
                alt="Cardigans"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="py-2">
              <h3 className="text-xs font-semibold tracking-wide text-card-foreground">
                CARDIGANS
              </h3>
            </div>
          </Card>

          <Card className="group relative overflow-hidden border-0 shadow-none bg-card md:col-span-3">
            <div className="relative h-40 lg:h-60 overflow-hidden">
              <img
                src="https://www.next.co.uk/cms/resource/blob/1225838/489241e1027dcf66e8d755fe4a0057f3/relaxed-formal-edit-data.jpg"
                alt="Relaxed Formal Edit"
                className="h-full w-full object-cover "
              />
            </div>
            <div className="py-2">
              <h3 className="text-xs font-semibold tracking-wide text-card-foreground">
                RELAXED FORMAL EDIT
              </h3>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
