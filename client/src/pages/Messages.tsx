import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle, Send, Search } from "lucide-react";
import { useState } from "react";

interface Conversation {
  id: string;
  userId: string;
  userName: string;
  userPhoto?: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    userId: "user1",
    userName: "Sarah Johnson",
    lastMessage: "Hey! Thanks for connecting. Would love to chat about the coding contest.",
    timestamp: "2m ago",
    unread: true,
  },
  {
    id: "2",
    userId: "user2",
    userName: "Mike Chen",
    lastMessage: "Did you check out that scholarship opportunity?",
    timestamp: "1h ago",
    unread: false,
  },
];

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-info/10 to-primary/10 border-b">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <MessageCircle className="w-10 h-10 text-info" />
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground" data-testid="page-title">
              Messages
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Chat with your connections in real-time
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="h-[600px] flex flex-col md:flex-row overflow-hidden">
          {/* Conversations List */}
          <div className={`w-full md:w-80 border-r flex flex-col ${selectedConversation ? 'hidden md:flex' : 'flex'}`}>
            <CardHeader className="border-b pb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search messages..."
                  className="pl-10"
                  data-testid="input-search-messages"
                />
              </div>
            </CardHeader>
            
            <div className="flex-1 overflow-y-auto">
              {mockConversations.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <MessageCircle className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No conversations yet</h3>
                  <p className="text-sm text-muted-foreground">Connect with students to start messaging</p>
                </div>
              ) : (
                mockConversations.map((conversation) => {
                  const initials = conversation.userName.split(' ').map(n => n[0]).join('').toUpperCase();
                  
                  return (
                    <div
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation.id)}
                      className={`p-4 border-b cursor-pointer hover-elevate transition-colors ${
                        selectedConversation === conversation.id ? 'bg-muted' : ''
                      }`}
                      data-testid={`conversation-${conversation.id}`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={conversation.userPhoto} alt={conversation.userName} />
                          <AvatarFallback className="bg-gradient-to-br from-primary to-info text-primary-foreground">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className={`font-semibold truncate ${conversation.unread ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {conversation.userName}
                            </h4>
                            <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                              {conversation.timestamp}
                            </span>
                          </div>
                          <p className={`text-sm truncate ${conversation.unread ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                            {conversation.lastMessage}
                          </p>
                        </div>
                        
                        {conversation.unread && (
                          <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Chat Window */}
          <div className={`flex-1 flex flex-col ${selectedConversation ? 'flex' : 'hidden md:flex'}`}>
            {selectedConversation ? (
              <>
                <CardHeader className="border-b pb-4">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="md:hidden"
                      onClick={() => setSelectedConversation(null)}
                    >
                      ←
                    </Button>
                    <Avatar>
                      <AvatarFallback className="bg-gradient-to-br from-primary to-info text-primary-foreground">
                        SJ
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">Sarah Johnson</h3>
                      <p className="text-xs text-muted-foreground">Online</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 overflow-y-auto p-4">
                  <div className="text-center text-sm text-muted-foreground mb-4">
                    Real-time messaging will be enabled in the next phase
                  </div>
                </CardContent>
                
                <div className="border-t p-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      data-testid="input-message"
                    />
                    <Button data-testid="button-send-message">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <MessageCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">Select a conversation</h3>
                  <p className="text-muted-foreground">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
