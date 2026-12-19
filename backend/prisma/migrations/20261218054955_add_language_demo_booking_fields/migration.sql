-- AlterTable
ALTER TABLE "DemoBooking" ADD COLUMN     "courseType" TEXT NOT NULL DEFAULT 'SCHOOL_TUITION',
ADD COLUMN     "goal" TEXT,
ADD COLUMN     "language" TEXT,
ADD COLUMN     "level" TEXT,
ADD COLUMN     "preferredBatch" TEXT,
ALTER COLUMN "childClass" DROP NOT NULL,
ALTER COLUMN "board" DROP NOT NULL,
ALTER COLUMN "subject" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "DemoBooking_courseType_idx" ON "DemoBooking"("courseType");
