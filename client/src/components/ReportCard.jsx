import React from 'react'
import { useState } from 'react';
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { ThumbsUp } from 'lucide-react'
import CommentIcon from '@mui/icons-material/Comment';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from '@base-ui/react';
import MapComponent from './MapComponent';
import api from '@/lib/axios';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import { FileText, Sparkles } from 'lucide-react';
const ReportCard = ({ report }) => {

    const [upvote, setUpvote] = useState(report.upvote_count)
    const [clicked, setClicked] = useState(false);
    console.log("User has upvoted:", report.user_has_upvoted);

    const handleUpvote = async () => {
        try {
            await api.post(`/upvotes/${report.id}`)
            setUpvote(prev => prev + 1);
            setClicked(true);
        }
        catch (err) {
            console.log(err);
        }
    }
    return (
        <div className="w-full flex justify-center px-2">
  <Card
    className="
      text-white bg-gray-900 shadow-lg border-2 border-gray-700 rounded-xl
      w-full max-w-5xl
      min-h-[160px] md:h-60
      p-2 md:p-3
      flex flex-row gap-2 md:gap-4
      overflow-hidden
    "
  >
    
    <div className="shrink-0 flex items-center md:px-2">
      <img
        src={report.image_url}
        alt={report.title}
        className="
          
          w-40 h-60
          md:w-52 md:h-52
          object-cover rounded-lg
          shrink-0
        "
      />
    </div>

    
    <div className="flex-1 min-w-0 flex flex-col justify-center">
      
      
      <CardHeader className="p-2 md:p-4">
        <CardTitle className="text-base sm:text-lg font-bold truncate">
          {report.title}
        </CardTitle>
      </CardHeader>

      
      <CardContent className="p-2 md:p-4">
        
        <div className="flex flex-wrap gap-1.5 md:gap-2">
          <Badge variant="secondary" className="text-xs">
            {report.category}
          </Badge>

          <Badge className="bg-yellow-500 text-black text-xs">
            {report.status}
          </Badge>

          <Badge className="bg-red-500 text-white text-xs">
            {report.priority}
          </Badge>
        </div>

       
        <div className="flex items-start gap-1.5 mt-2">
          <LocationPinIcon
            style={{
              fontSize: "18px",
              color: "red",
              flexShrink: 0
            }}
          />

          <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">
            {report.address}
          </p>
        </div>
      </CardContent>

      
      <p className="
        px-2 md:px-5
        text-xs sm:text-sm
        text-gray-300
        line-clamp-2
      ">
        {report.description}
      </p>

      {/* Footer */}
      <CardFooter
        className="
          border-none
          p-2 md:p-4
          flex flex-wrap
          items-center
          gap-2 md:gap-6
        "
      >
        
        <div className="flex items-center gap-1">
          <p className="opacity-70 text-xs">
            Reporter:
          </p>

          <div className="
            max-w-[100px] sm:max-w-[140px]
            truncate
            rounded-lg
            border border-gray-700
            px-1.5 py-0.5
            text-xs font-semibold
          ">
            {report.full_name}
          </div>
        </div>

        
        <div className="flex items-center gap-1">
          <p className="opacity-70 text-xs">
            Date:
          </p>

          <div className="
            rounded-lg
            border border-gray-700
            px-1.5 py-0.5
            text-xs font-semibold
          ">
            {report.created_at.split("T")[0]}
          </div>
        </div>

        
        <div className="flex items-center gap-3">
          
          <div className="flex items-center gap-1">
            {clicked ? (
              <ThumbUpIcon
                style={{
                  fontSize: 18,
                  color: "white"
                }}
              />
            ) : (
              <ThumbsUp
                className="
                  cursor-pointer
                  transition-transform
                  duration-150
                  hover:scale-105
                  active:scale-90
                "
                onClick={handleUpvote}
                color="white"
                size={18}
              />
            )}

            <p className="text-sm">
              {upvote}
            </p>
          </div>

          
          <Dialog>
            <DialogTrigger asChild>
              <Button
                className="
                  text-black bg-white
                  rounded-lg
                  h-7
                  px-2
                  text-xs
                "
              >
                View Details
              </Button>
            </DialogTrigger>

            <DialogContent
              className="
                w-[95vw]
                max-w-4xl
                max-h-[95vh]
                overflow-hidden
              "
            >
              <DialogHeader>
                <DialogTitle className="text-lg md:text-xl">
                  {report.title}
                </DialogTitle>

                <p className="text-sm">
                  Report Details
                </p>
              </DialogHeader>

              <div className="overflow-y-auto space-y-3 pr-1">

                
                <div className="
                  flex
                  flex-col
                  sm:flex-row
                  gap-4
                ">
                  <img
                    src={report.image_url}
                    alt={report.title}
                    className="
                      w-full
                      sm:w-52
                      h-48
                      sm:h-52
                      object-cover
                      rounded-lg
                      shrink-0
                    "
                  />

                  <div className="
                    bg-gray-800/60
                    border-2
                    shadow-lg
                    w-full
                    rounded-lg
                    border-gray-700
                    flex flex-col
                  ">
                    <div className="p-2">
                      <p className="opacity-70 text-sm font-semibold">
                        Category
                      </p>

                      <p className="font-bold text-sm">
                        {report.category}
                      </p>
                    </div>

                    <div className="p-2 flex justify-between items-center">
                      <p className="opacity-70 text-sm font-semibold">
                        Status
                      </p>

                      <Badge className="bg-yellow-600 text-yellow-300">
                        {report.status}
                      </Badge>
                    </div>

                    <div className="p-2 flex justify-between items-center">
                      <p className="opacity-70 text-sm font-semibold">
                        Priority
                      </p>

                      <Badge className="bg-red-800 text-red-300">
                        {report.priority}
                      </Badge>
                    </div>

                    <div className="flex items-start gap-2 p-2">
                      <LocationPinIcon
                        style={{
                          fontSize: "18px",
                          color: "red",
                          flexShrink: 0
                        }}
                      />

                      <p className="text-sm break-words">
                        {report.address}
                      </p>
                    </div>
                  </div>
                </div>

                
                <div className="
                  w-full
                  border-2
                  p-3
                  border-blue-700/60
                  bg-blue-950/40
                  rounded-lg
                ">
                  <div className="flex items-center gap-3">
                    <FileText
                      className="text-blue-400"
                      size={17}
                    />

                    <p className="
                      text-sm
                      font-semibold
                      text-blue-100
                    ">
                      Description
                    </p>
                  </div>

                  <p className="text-sm text-gray-200 mt-1">
                    {report.description}
                  </p>
                </div>

                
                {report.ai_summary && (
                  <div className="
                    w-full
                    border-2
                    p-3
                    border-violet-700/60
                    bg-violet-950/40
                    rounded-lg
                  ">
                    <div className="flex items-center gap-3">
                      <Sparkles
                        className="text-violet-400"
                        size={17}
                      />

                      <p className="
                        text-sm
                        font-semibold
                        text-violet-100
                      ">
                        AI Summary
                      </p>
                    </div>

                    <p className="text-sm text-gray-200 mt-1">
                      {report.ai_summary}
                    </p>
                  </div>
                )}

                
                <div>
                  <p className="opacity-70 text-sm mb-1">
                    Location
                  </p>

                  <div className="
                    w-full
                    border
                    p-2
                    border-gray-700
                    rounded-lg
                  ">
                    <MapComponent
                      lat={report.latitude}
                      long={report.longitude}
                    />
                  </div>
                </div>

                
                <div className="
                  flex
                  flex-col
                  sm:flex-row
                  sm:justify-between
                  gap-2
                  text-sm
                ">
                  <div className="flex items-center gap-2">
                    <p className="opacity-70">
                      Reporter:
                    </p>

                    <p className="font-semibold">
                      {report.full_name}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <p className="opacity-70">
                      Reported On:
                    </p>

                    <p className="font-semibold">
                      {report.created_at.split("T")[0]}
                    </p>
                  </div>
                </div>

              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardFooter>
    </div>
  </Card>
</div>
    )
}

export default ReportCard