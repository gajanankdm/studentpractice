import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LiComponent } from './shared/component/li/li.component';
import { TablesComponent } from './shared/component/tables/tables.component';
import { CardsComponent } from './shared/component/cards/cards.component';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { ProductComponent } from './shared/component/product/product.component';

@NgModule({
  declarations: [
    AppComponent,
    LiComponent,
    TablesComponent,
    CardsComponent,
    ProductComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
